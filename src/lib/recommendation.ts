import {
  AgeRangeId,
  BudgetRangeId,
  LearningGoalId,
  PlayPreferenceId,
  Product,
  ToyFinderConfig,
} from '../types';

export interface ToyFinderSelection {
  ageRange: AgeRangeId;
  learningGoals: LearningGoalId[];
  playPreferences: PlayPreferenceId[];
  budgetRange: BudgetRangeId;
}

export interface RecommendationResult {
  product: Product;
  score: number; // 0–100 weighted score
  learningGoalScore: number; // 0–100
  playPreferenceScore: number; // 0–100
  budgetScore: number; // 0–100
  matchedGoals: string[];
  matchedPreferences: string[];
  reasons: string[];
}

export interface RecommendationOutput {
  results: RecommendationResult[];
  eligibleAfterAgeCount: number;
  eligibleAfterBudgetCount: number;
  excludedByAgeCount: number;
  excludedByBudgetCount: number;
  emptyReason?: 'no-age-match' | 'no-budget-match' | 'no-active-products';
}

/**
 * Transparent rule-based recommendation engine for SD Toy Finder.
 * Stage 1 (Hard Filter): Exclude inactive, unverified age metadata, or age-inappropriate products.
 * Stage 2 (Budget Filter): Respect customer's maximum budget.
 * Stage 3 (Weighted Scoring):
 *   - Learning goals match (default 45%)
 *   - Play preferences match (default 30%)
 *   - Budget fit (default 25%)
 * Returns up to 3 top-ranked eligible products with clear Vietnamese explanations.
 */
export function runToyFinderRecommendations(
  products: Product[],
  config: ToyFinderConfig,
  selection: ToyFinderSelection,
  lang: 'vi' | 'en' = 'vi'
): RecommendationOutput {
  const activeProducts = products.filter((p) => p.active);

  if (activeProducts.length === 0) {
    return {
      results: [],
      eligibleAfterAgeCount: 0,
      eligibleAfterBudgetCount: 0,
      excludedByAgeCount: 0,
      excludedByBudgetCount: 0,
      emptyReason: 'no-active-products',
    };
  }

  // Step 1: Hard age suitability filter (never silently recommend age-inappropriate products)
  const ageEligible = activeProducts.filter(
    (p) => p.ageMetadataVerified && p.ageRanges.includes(selection.ageRange)
  );
  const excludedByAgeCount = activeProducts.length - ageEligible.length;

  if (ageEligible.length === 0) {
    return {
      results: [],
      eligibleAfterAgeCount: 0,
      eligibleAfterBudgetCount: 0,
      excludedByAgeCount,
      excludedByBudgetCount: 0,
      emptyReason: 'no-age-match',
    };
  }

  // Step 2: Respect customer's maximum budget
  const budgetConfig = config.budgetRanges.find((b) => b.id === selection.budgetRange);
  const minBudget = budgetConfig?.min ?? 0;
  const maxBudget = budgetConfig?.max ?? null;

  const budgetEligible = ageEligible.filter((p) => {
    if (maxBudget !== null) {
      return p.price <= maxBudget;
    }
    return true;
  });
  const excludedByBudgetCount = ageEligible.length - budgetEligible.length;

  if (budgetEligible.length === 0) {
    return {
      results: [],
      eligibleAfterAgeCount: ageEligible.length,
      eligibleAfterBudgetCount: 0,
      excludedByAgeCount,
      excludedByBudgetCount,
      emptyReason: 'no-budget-match',
    };
  }

  // Normalize weights in case admin edited them
  const totalWeight =
    config.weights.learningGoals +
    config.weights.playPreferences +
    config.weights.budgetFit || 100;
  const wGoals = config.weights.learningGoals / totalWeight;
  const wPlay = config.weights.playPreferences / totalWeight;
  const wBudget = config.weights.budgetFit / totalWeight;

  const goalLabelMap = new Map(config.learningGoals.map((g) => [g.id, g.label]));
  const playLabelMap = new Map(config.playPreferences.map((p) => [p.id, p.label]));
  const ageLabel =
    config.ageRanges.find((a) => a.id === selection.ageRange)?.label ?? selection.ageRange;

  const scored: RecommendationResult[] = budgetEligible.map((product) => {
    // Learning goals overlap ratio
    const matchedGoalIds = selection.learningGoals.filter((g) =>
      product.learningGoals.includes(g)
    );
    const learningGoalScore =
      selection.learningGoals.length > 0
        ? Math.round((matchedGoalIds.length / selection.learningGoals.length) * 100)
        : 50;

    // Play preferences overlap ratio
    const matchedPlayIds = selection.playPreferences.filter((pref) =>
      product.playPreferences.includes(pref)
    );
    const playPreferenceScore =
      selection.playPreferences.length > 0
        ? Math.round((matchedPlayIds.length / selection.playPreferences.length) * 100)
        : 50;

    // Budget fit score: 100 if inside exact [min, max], slightly lower if below min range
    let budgetScore = 100;
    if (maxBudget !== null) {
      if (product.price >= minBudget && product.price <= maxBudget) {
        budgetScore = 100;
      } else if (product.price < minBudget) {
        const diffRatio = minBudget > 0 ? (minBudget - product.price) / minBudget : 0;
        budgetScore = Math.max(60, Math.round(100 - diffRatio * 40));
      }
    } else if (product.price < minBudget) {
      budgetScore = 65;
    }

    const totalScore = Math.round(
      learningGoalScore * wGoals + playPreferenceScore * wPlay + budgetScore * wBudget
    );

    const matchedGoals = matchedGoalIds.map((id) => goalLabelMap.get(id) ?? id);
    const matchedPreferences = matchedPlayIds.map((id) => playLabelMap.get(id) ?? id);

    const reasons: string[] =
      lang === 'en'
        ? [`Matches age group ${ageLabel}.`]
        : [`Phù hợp nhóm tuổi ${ageLabel} theo dữ liệu phân loại.`];

    if (matchedGoals.length > 0) {
      reasons.push(
        lang === 'en'
          ? `Supports goals: ${matchedGoals.join(', ')}.`
          : `Đáp ứng mục tiêu: ${matchedGoals.join(', ')}.`
      );
    }
    if (matchedPreferences.length > 0) {
      reasons.push(
        lang === 'en'
          ? `Fits play style: ${matchedPreferences.join(', ')}.`
          : `Hợp hình thức chơi: ${matchedPreferences.join(', ')}.`
      );
    }
    if (maxBudget !== null && product.price >= minBudget && product.price <= maxBudget) {
      reasons.push(
        lang === 'en'
          ? `Fits right within your selected budget (${budgetConfig?.label}).`
          : `Nằm trọn trong khoảng ngân sách đã chọn (${budgetConfig?.label}).`
      );
    } else if (maxBudget !== null) {
      reasons.push(
        lang === 'en'
          ? `Below your maximum budget (${budgetConfig?.label}).`
          : `Thấp hơn mức ngân sách tối đa bạn đặt ra (${budgetConfig?.label}).`
      );
    } else {
      reasons.push(
        lang === 'en' ? 'Matches your flexible budget range.' : 'Phù hợp khung ngân sách mở rộng.'
      );
    }

    return {
      product,
      score: totalScore,
      learningGoalScore,
      playPreferenceScore,
      budgetScore,
      matchedGoals,
      matchedPreferences,
      reasons,
    };
  });

  // Sort deterministically: highest score, then in-stock priority, then featured
  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    if ((b.product.stock > 0 ? 1 : 0) !== (a.product.stock > 0 ? 1 : 0)) {
      return (b.product.stock > 0 ? 1 : 0) - (a.product.stock > 0 ? 1 : 0);
    }
    return (b.product.featured ? 1 : 0) - (a.product.featured ? 1 : 0);
  });

  return {
    results: scored.slice(0, 3),
    eligibleAfterAgeCount: ageEligible.length,
    eligibleAfterBudgetCount: budgetEligible.length,
    excludedByAgeCount,
    excludedByBudgetCount,
  };
}
