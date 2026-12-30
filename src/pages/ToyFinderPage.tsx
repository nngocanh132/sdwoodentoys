import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Compass,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import {
  AgeRangeIllustration,
  EmptySearchIllustration,
  LearningGoalIllustration,
  WoodenBirdIllustration,
  WoodenCloudIllustration,
  WoodenElephantIllustration,
  WoodenPuzzlePattern,
  WoodenRainbowIllustration,
  WoodenStarIllustration,
} from '../components/PlayfulDecor';
import { ProductVisual } from '../components/ProductVisual';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import {
  localizeCategory,
  localizeProduct,
  localizeToyFinderConfig,
} from '../i18n/contentEn';
import { formatVND } from '../lib/format';
import { runToyFinderRecommendations } from '../lib/recommendation';
import { Link } from '../lib/router';
import { AgeRangeId, BudgetRangeId, LearningGoalId, PlayPreferenceId } from '../types';

export const ToyFinderPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { state, addToCart, trackEvent } = useStore();
  const config = useMemo(
    () => localizeToyFinderConfig(state.toyFinderConfig, lang),
    [state.toyFinderConfig, lang]
  );

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [ageRange, setAgeRange] = useState<AgeRangeId | null>(null);
  const [learningGoals, setLearningGoals] = useState<LearningGoalId[]>([]);
  const [playPreferences, setPlayPreferences] = useState<PlayPreferenceId[]>([]);
  const [budgetRange, setBudgetRange] = useState<BudgetRangeId | null>(null);

  useEffect(() => {
    trackEvent('toy_finder_start', 'Mở SD Toy Finder', '/toy-finder');
  }, [trackEvent]);

  const toggleGoal = (id: LearningGoalId) => {
    setLearningGoals((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePlay = (id: PlayPreferenceId) => {
    setPlayPreferences((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const canProceed =
    (step === 1 && ageRange !== null) ||
    (step === 2 && learningGoals.length > 0) ||
    (step === 3 && playPreferences.length > 0) ||
    (step === 4 && budgetRange !== null);

  const handleNext = () => {
    if (!canProceed) return;
    if (step === 4) {
      setStep(5);
      trackEvent(
        'toy_finder_complete',
        `age=${ageRange}|budget=${budgetRange}`,
        '/toy-finder'
      );
    } else {
      setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5);
    }
  };

  const handlePrev = () => {
    if (step > 1) setStep((s) => (s - 1) as 1 | 2 | 3 | 4 | 5);
  };

  const handleRestart = () => {
    setStep(1);
    setAgeRange(null);
    setLearningGoals([]);
    setPlayPreferences([]);
    setBudgetRange(null);
  };

  const recommendationOutput = useMemo(() => {
    if (step !== 5 || !ageRange || !budgetRange) return null;
    const localizedProducts = state.products.map((p) => localizeProduct(p, lang));
    return runToyFinderRecommendations(
      localizedProducts,
      config,
      {
        ageRange,
        learningGoals,
        playPreferences,
        budgetRange,
      },
      lang
    );
  }, [step, state.products, config, ageRange, learningGoals, playPreferences, budgetRange, lang]);

  const stepLabels = [
    ...t.toyFinder.steps,
    lang === 'en' ? 'Results' : 'Kết quả gợi ý',
  ];

  return (
    <div className="relative overflow-hidden bg-[#F5EBDD] min-h-[calc(100vh-140px)] py-10 lg:py-14">
      {/* Subtle organic backdrop shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-[#E8EDE4]/70 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 -right-24 w-80 h-80 rounded-full bg-white/50 blur-2xl"
      />
      <WoodenCloudIllustration
        className="pointer-events-none hidden lg:block absolute top-16 left-10 w-20 h-12 animate-sd-float opacity-90"
        color="#FFFFFF"
      />
      <WoodenStarIllustration
        className="pointer-events-none hidden lg:block absolute top-24 right-16 w-8 h-8 animate-sd-float-delayed opacity-90"
        color="#C89B6D"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-3">
            <WoodenRainbowIllustration className="w-20 h-14 animate-sd-float" />
          </div>
          <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#496B4A] mb-2">
            <Compass className="w-4 h-4" />
            <span>
              {t.toyFinder.title} · {t.toyFinder.kicker}
            </span>
          </p>
          <h1
            className="text-[28px] sm:text-[36px] font-extrabold text-[#343B32] tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.toyFinder.kicker}
          </h1>
          <p className="mt-2 text-[14px] sm:text-[15px] text-[#5C6459] max-w-xl mx-auto">
            {t.toyFinder.subtitle} {t.toyFinder.privacyNote}
          </p>
        </div>

        {/* Multi-step progress indicator */}
        <div className="mb-8">
          <div className="h-2 rounded-full bg-[#DFD5C7] overflow-hidden mb-3">
            <div
              className="h-full bg-[#496B4A] rounded-full transition-all duration-300 ease-out"
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
          <div className="grid grid-cols-5 gap-2">
            {stepLabels.map((label, idx) => {
              const num = idx + 1;
              const isCurrent = step === num;
              const isDone = step > num;
              return (
                <div key={label} className="text-center">
                  <span
                    className={`hidden sm:block text-[12px] transition-colors duration-200 ${
                      isCurrent
                        ? 'font-bold text-[#496B4A]'
                        : isDone
                        ? 'font-medium text-[#343B32]'
                        : 'text-[#7B7A72]'
                    }`}
                  >
                    {num}. {label}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="sm:hidden text-center text-[13px] font-semibold text-[#496B4A] mt-1">
            {t.toyFinder.stepLabel(step, 5)}: {stepLabels[step - 1]}
          </p>
        </div>

        {/* Main Card */}
        <div
          key={step}
          className="bg-white border border-[#E5DACB] rounded-2xl p-6 sm:p-10 sd-card-static sd-step-enter"
        >
          {/* Step 1: Age Range */}
          {step === 1 && (
            <div>
              <h2
                className="text-[22px] sm:text-[26px] font-extrabold text-[#343B32] mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t.toyFinder.step1Title}
              </h2>
              <p className="text-[14px] text-[#5C6459] mb-6">{t.toyFinder.step1Hint}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.ageRanges.map((age) => {
                  const selected = ageRange === age.id;
                  return (
                    <button
                      key={age.id}
                      type="button"
                      onClick={() => setAgeRange(age.id)}
                      className={`sd-btn text-left p-5 rounded-2xl border-2 flex items-start gap-4 ${
                        selected
                          ? 'bg-[#496B4A] border-[#496B4A] text-white sd-select-pop sd-btn-primary'
                          : 'bg-[#E8EDE4] border-[#D3DEC9] text-[#343B32] hover:border-[#496B4A]'
                      }`}
                    >
                      <div className="w-13 h-13 rounded-xl bg-white/95 flex items-center justify-center shrink-0">
                        <AgeRangeIllustration id={age.id} className="w-10 h-10 hover-sd-wiggle" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[19px] font-extrabold tabular-nums"
                            style={{ fontFamily: 'var(--font-heading)' }}
                          >
                            {age.label}
                          </span>
                          {selected && <Check className="w-5 h-5 shrink-0" />}
                        </div>
                        <p
                          className={`mt-1 text-[13px] ${
                            selected ? 'text-[#E8EDE4]' : 'text-[#4C5449]'
                          }`}
                        >
                          {age.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Learning Goals */}
          {step === 2 && (
            <div>
              <h2
                className="text-[22px] sm:text-[26px] font-extrabold text-[#343B32] mb-2"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t.toyFinder.step2Title}
              </h2>
              <p className="text-[14px] text-[#5C6459] mb-6">{t.toyFinder.step2Hint}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {config.learningGoals.map((goal) => {
                  const selected = learningGoals.includes(goal.id);
                  return (
                    <button
                      key={goal.id}
                      type="button"
                      onClick={() => toggleGoal(goal.id)}
                      className={`sd-btn text-left p-4 rounded-xl border-2 flex items-start gap-3.5 ${
                        selected
                          ? 'bg-[#496B4A] border-[#496B4A] text-white sd-select-pop sd-btn-primary'
                          : 'bg-[#E8EDE4] border-[#D3DEC9] text-[#343B32] hover:border-[#496B4A]'
                      }`}
                    >
                      <div className="w-11 h-11 rounded-xl bg-white/95 flex items-center justify-center shrink-0">
                        <LearningGoalIllustration id={goal.id} className="w-8 h-8 hover-sd-wiggle" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-[15px] font-bold"
                            style={{ fontFamily: 'var(--font-heading)' }}
                          >
                            {goal.label}
                          </span>
                          {selected && <Check className="w-4 h-4 shrink-0" />}
                        </div>
                        <p
                          className={`mt-1 text-[12px] leading-snug ${
                            selected ? 'text-[#E8EDE4]' : 'text-[#4C5449]'
                          }`}
                        >
                          {goal.shortDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Play Preferences */}
          {step === 3 && (
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2
                    className="text-[22px] sm:text-[26px] font-extrabold text-[#343B32] mb-2"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {t.toyFinder.step3Title}
                  </h2>
                  <p className="text-[14px] text-[#5C6459]">{t.toyFinder.step3Hint}</p>
                </div>
                <WoodenBirdIllustration className="hidden sm:block w-16 h-14 shrink-0 hover-sd-wiggle" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {config.playPreferences.map((pref) => {
                  const selected = playPreferences.includes(pref.id);
                  return (
                    <button
                      key={pref.id}
                      type="button"
                      onClick={() => togglePlay(pref.id)}
                      className={`sd-btn text-left p-5 rounded-xl border-2 ${
                        selected
                          ? 'bg-[#496B4A] border-[#496B4A] text-white sd-select-pop sd-btn-primary'
                          : 'bg-[#E8EDE4] border-[#D3DEC9] text-[#343B32] hover:border-[#496B4A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[16px] font-bold"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {pref.label}
                        </span>
                        {selected && <Check className="w-4 h-4 shrink-0" />}
                      </div>
                      <p
                        className={`mt-1 text-[13px] ${
                          selected ? 'text-[#E8EDE4]' : 'text-[#4C5449]'
                        }`}
                      >
                        {pref.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: Budget */}
          {step === 4 && (
            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2
                    className="text-[22px] sm:text-[26px] font-extrabold text-[#343B32] mb-2"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {t.toyFinder.step4Title}
                  </h2>
                  <p className="text-[14px] text-[#5C6459]">{t.toyFinder.step4Hint}</p>
                </div>
                <WoodenElephantIllustration className="hidden sm:block w-18 h-14 shrink-0 hover-sd-wiggle" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {config.budgetRanges.map((budget) => {
                  const selected = budgetRange === budget.id;
                  return (
                    <button
                      key={budget.id}
                      type="button"
                      onClick={() => setBudgetRange(budget.id)}
                      className={`sd-btn text-left p-5 rounded-xl border-2 ${
                        selected
                          ? 'bg-[#496B4A] border-[#496B4A] text-white sd-select-pop sd-btn-primary'
                          : 'bg-[#E8EDE4] border-[#D3DEC9] text-[#343B32] hover:border-[#496B4A]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="text-[18px] font-extrabold tabular-nums"
                          style={{ fontFamily: 'var(--font-heading)' }}
                        >
                          {budget.label}
                        </span>
                        {selected && <Check className="w-5 h-5" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Results */}
          {step === 5 && recommendationOutput && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5">
                <div className="flex items-start gap-3">
                  {recommendationOutput.results.length > 0 && (
                    <WoodenStarIllustration
                      className="w-8 h-8 shrink-0 mt-0.5 animate-sd-float"
                      color="#C89B6D"
                    />
                  )}
                  <div>
                    <h2
                      className="text-[22px] sm:text-[26px] font-extrabold text-[#343B32]"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {recommendationOutput.results.length > 0
                        ? t.toyFinder.resultsTitle(recommendationOutput.results.length)
                        : t.toyFinder.noMatchTitle}
                    </h2>
                    <p className="mt-1 text-[13px] text-[#5C6459]">{t.toyFinder.resultsSubtitle}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#496B4A] text-[#496B4A] text-[13px] font-semibold hover:bg-[#E8EDE4] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>{t.toyFinder.restartBtn}</span>
                </button>
              </div>
              <div className="max-w-xs opacity-75">
                <WoodenPuzzlePattern />
              </div>

              {recommendationOutput.results.length === 0 ? (
                <div className="bg-[#FAF5EE] border border-[#E5DACB] rounded-2xl p-8 text-center">
                  <EmptySearchIllustration className="w-44 h-36 mx-auto mb-3 animate-sd-float" />
                  <p
                    className="text-[18px] font-bold text-[#343B32]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {t.toyFinder.noMatchTitle}
                  </p>
                  <p className="mt-2 text-[14px] text-[#5C6459] max-w-lg mx-auto">
                    {t.toyFinder.noMatchDesc}
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setStep(
                          recommendationOutput.emptyReason === 'no-budget-match' ? 4 : 1
                        )
                      }
                      className="px-5 py-2.5 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold"
                    >
                      {t.toyFinder.editFiltersBtn}
                    </button>
                    <Link
                      to="/shop"
                      className="px-5 py-2.5 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold"
                    >
                      {t.toyFinder.viewCatalogBtn}
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {recommendationOutput.results.map((rec, index) => {
                    const rawCategory = state.categories.find(
                      (c) => c.id === rec.product.categoryId
                    );
                    const category = rawCategory ? localizeCategory(rawCategory, lang) : undefined;
                    const isOut = rec.product.stock <= 0;
                    return (
                      <article
                        key={rec.product.id}
                        style={{ animationDelay: `${Math.min(index * 70, 350)}ms` }}
                        className="group sd-card sd-stagger border border-[#E5DACB] rounded-2xl overflow-hidden bg-[#FAF5EE] grid grid-cols-1 md:grid-cols-12 hover:border-[#C5D1B8]"
                      >
                        <div className="md:col-span-4">
                          <ProductVisual
                            product={rec.product}
                            aspectClass="aspect-[4/3] md:h-full"
                            showIllustrativeLabel={false}
                          />
                        </div>
                        <div className="md:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5C6459] mb-1.5">
                              <span>
                                #{index + 1} · {rec.product.sku} ·{' '}
                                {category?.label ?? (lang === 'en' ? 'Wooden toys' : 'Đồ chơi gỗ')}
                              </span>
                              <span className="font-semibold text-[#496B4A] tabular-nums">
                                {t.toyFinder.matchScoreLabel}: {rec.score}%
                              </span>
                            </div>

                            <h3
                              className="text-[20px] font-extrabold text-[#343B32]"
                              style={{ fontFamily: 'var(--font-heading)' }}
                            >
                              {rec.product.name}
                            </h3>
                            <p className="mt-1 text-[16px] font-bold text-[#496B4A] tabular-nums">
                              {formatVND(rec.product.price, lang)}{' '}
                              <span className="text-[13px] font-normal text-[#5C6459]">
                                · {rec.product.ageLabel}
                              </span>
                            </p>

                            <ul className="mt-3 space-y-1 text-[13px] text-[#4C5449]">
                              {rec.reasons.map((reason) => (
                                <li key={reason} className="flex items-start gap-2">
                                  <Check className="w-3.5 h-3.5 text-[#496B4A] shrink-0 mt-1" />
                                  <span>{reason}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-[#E5DACB]">
                            <Link
                              to={`/products/${rec.product.slug}`}
                              className="sd-btn px-4 py-2.5 rounded-xl border border-[#496B4A] text-[#496B4A] text-[13px] font-semibold hover:bg-[#E8EDE4]"
                            >
                              {t.productCard.viewDetail}
                            </Link>
                            <button
                              type="button"
                              disabled={isOut}
                              onClick={() => addToCart(rec.product.id, 1)}
                              className="sd-btn sd-btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#496B4A] text-white text-[13px] font-semibold hover:bg-[#3A563B] disabled:bg-[#DFD9CF] disabled:text-[#7E7A72]"
                            >
                              <ShoppingBag className="w-4 h-4" />
                              <span>
                                {isOut ? t.productCard.outOfStock : t.productCard.addToCart}
                              </span>
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}

                  <div className="text-[12px] text-[#5C6459] bg-[#F5EBDD] rounded-xl p-4">
                    {lang === 'en'
                      ? `Filtered across ${state.products.filter((p) => p.active).length} active toys, prioritizing age suitability and your selected budget.`
                      : `Lọc dựa trên ${state.products.filter((p) => p.active).length} sản phẩm hiện có, ưu tiên đúng độ tuổi và nằm trong mức ngân sách bạn đã chọn.`}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Footer controls for Steps 1–4 */}
          {step < 5 && (
            <div className="mt-8 pt-6 border-t border-[#F0E6D8] flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={handlePrev}
                disabled={step === 1}
                className="sd-btn inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-[#D8CCB9] text-[#343B32] text-[14px] font-medium hover:bg-[#FAF5EE] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{t.toyFinder.backBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={!canProceed}
                className="sd-btn sd-btn-primary inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B] disabled:bg-[#D8CCB9] disabled:text-[#76726A] disabled:cursor-not-allowed"
              >
                <span>{step === 4 ? t.toyFinder.seeResultsBtn : t.toyFinder.nextBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
