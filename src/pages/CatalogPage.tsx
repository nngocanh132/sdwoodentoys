import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import {
  AgeRangeIllustration,
  EmptySearchIllustration,
  LearningGoalIllustration,
  WoodenBlockCluster,
  WoodenPuzzlePattern,
} from '../components/PlayfulDecor';
import { ProductCard } from '../components/ProductCard';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import {
  localizeCategory,
  localizeProduct,
  localizeToyFinderConfig,
} from '../i18n/contentEn';
import { Link, useRouter } from '../lib/router';
import { AgeRangeId, LearningGoalId, ProductCategoryId } from '../types';

interface CatalogPageProps {
  mode?: 'all' | 'age' | 'categories';
}

export const CatalogPage: React.FC<CatalogPageProps> = ({ mode = 'all' }) => {
  const { lang, t } = useLanguage();
  const { state, trackEvent } = useStore();
  const { query } = useRouter();
  const finderConfig = useMemo(
    () => localizeToyFinderConfig(state.toyFinderConfig, lang),
    [state.toyFinderConfig, lang]
  );
  const localizedCategories = useMemo(
    () => state.categories.map((c) => localizeCategory(c, lang)),
    [state.categories, lang]
  );

  const [searchTerm, setSearchTerm] = useState(query.get('q') ?? '');
  const [selectedAge, setSelectedAge] = useState<AgeRangeId | 'all'>(
    (query.get('age') as AgeRangeId) || 'all'
  );
  const [selectedGoal, setSelectedGoal] = useState<LearningGoalId | 'all'>(
    (query.get('goal') as LearningGoalId) || 'all'
  );
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId | 'all'>(
    (query.get('category') as ProductCategoryId) || 'all'
  );
  const [priceBand, setPriceBand] = useState<'all' | 'under-300' | '300-500' | 'over-500'>('all');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sortBy, setSortBy] = useState<'relevance' | 'price-asc' | 'price-desc'>('relevance');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync URL query params when navigating between links
  useEffect(() => {
    setSearchTerm(query.get('q') ?? '');
    setSelectedAge((query.get('age') as AgeRangeId) || 'all');
    setSelectedGoal((query.get('goal') as LearningGoalId) || 'all');
    setSelectedCategory((query.get('category') as ProductCategoryId) || 'all');
  }, [query.toString()]);

  useEffect(() => {
    trackEvent('page_view', `Danh mục (${mode})`, window.location.pathname);
  }, [mode, trackEvent]);

  const filteredProducts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = state.products.filter((product) => {
      if (!product.active) return false;
      if (selectedAge !== 'all' && !product.ageRanges.includes(selectedAge)) return false;
      if (selectedGoal !== 'all' && !product.learningGoals.includes(selectedGoal)) return false;
      if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) return false;
      if (onlyInStock && product.stock <= 0) return false;
      if (priceBand === 'under-300' && product.price >= 300000) return false;
      if (priceBand === '300-500' && (product.price < 300000 || product.price > 500000)) return false;
      if (priceBand === 'over-500' && product.price <= 500000) return false;
      if (q) {
        const enProd = localizeProduct(product, 'en');
        const haystack = [
          product.name,
          product.sku,
          product.shortDescription,
          product.ageLabel,
          product.materials,
          enProd.name,
          enProd.shortDescription,
          enProd.ageLabel,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort((a, b) => {
      if ((a.isHeroSku ? 1 : 0) !== (b.isHeroSku ? 1 : 0)) {
        return (b.isHeroSku ? 1 : 0) - (a.isHeroSku ? 1 : 0);
      }
      if ((a.featured ? 1 : 0) !== (b.featured ? 1 : 0)) {
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      }
      return localizeProduct(a, lang).name.localeCompare(
        localizeProduct(b, lang).name,
        lang === 'en' ? 'en' : 'vi'
      );
    });
  }, [
    state.products,
    searchTerm,
    selectedAge,
    selectedGoal,
    selectedCategory,
    priceBand,
    onlyInStock,
    sortBy,
    lang,
  ]);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedAge('all');
    setSelectedGoal('all');
    setSelectedCategory('all');
    setPriceBand('all');
    setOnlyInStock(false);
    setSortBy('relevance');
  };

  const hasFilters =
    Boolean(searchTerm.trim()) ||
    selectedAge !== 'all' ||
    selectedGoal !== 'all' ||
    selectedCategory !== 'all' ||
    priceBand !== 'all' ||
    onlyInStock;

  const pageTitle =
    mode === 'age'
      ? lang === 'en'
        ? 'Shop wooden toys by age'
        : 'Chọn đồ chơi gỗ theo độ tuổi'
      : mode === 'categories'
      ? lang === 'en'
        ? 'By learning goal & category'
        : 'Chọn theo mục tiêu học tập & danh mục'
      : t.catalog.title;

  const pageDesc =
    mode === 'age'
      ? lang === 'en'
        ? 'Quickly browse educational wooden toys organized by recommended age range.'
        : 'Khám phá nhanh các bộ đồ chơi gỗ được phân loại theo từng nhóm độ tuổi.'
      : mode === 'categories'
      ? lang === 'en'
        ? 'Filter toys by skills like fine motor development, logic, creativity, or early math.'
        : 'Lọc sản phẩm theo kỹ năng trẻ đang quan tâm như vận động tinh, logic, sáng tạo hoặc làm quen toán học.'
      : t.catalog.subtitle;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      {/* Breadcrumb & Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-[13px] text-[#5C6459] mb-3">
          <Link to="/" className="hover:text-[#496B4A]">
            {t.common.home}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#343B32]">{pageTitle}</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex items-start gap-4">
            <WoodenBlockCluster className="hidden sm:block w-16 h-12 shrink-0 mt-1 hover-sd-wiggle" />
            <div>
              <h1
                className="text-[28px] sm:text-[34px] font-extrabold text-[#343B32] tracking-tight"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {pageTitle}
              </h1>
              <p className="mt-1.5 text-[15px] text-[#5C6459] max-w-2xl">{pageDesc}</p>
            </div>
          </div>
          <Link
            to="/toy-finder"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#E8EDE4] text-[#496B4A] text-[13px] font-semibold hover:bg-[#DCE4D5] transition-colors whitespace-nowrap shrink-0"
          >
            <span>
              {lang === 'en'
                ? 'Want tailored picks? Open SD Toy Finder'
                : 'Cần gợi ý cá nhân hóa? Mở SD Toy Finder'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="mt-6 max-w-xs opacity-75">
          <WoodenPuzzlePattern />
        </div>
      </div>

      {/* Mode-specific selector cards */}
      {mode === 'age' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {finderConfig.ageRanges.map((age) => {
            const active = selectedAge === age.id;
            return (
              <button
                key={age.id}
                type="button"
                onClick={() => setSelectedAge(active ? 'all' : age.id)}
                className={`sd-card text-left rounded-2xl p-5 border ${
                  active
                    ? 'bg-[#496B4A] text-white border-[#496B4A]'
                    : 'bg-[#F5EBDD] text-[#343B32] border-[#E5DACB] hover:border-[#496B4A]'
                }`}
              >
                <div className="w-11 h-11 rounded-xl bg-white/90 flex items-center justify-center mb-3">
                  <AgeRangeIllustration id={age.id} className="w-9 h-9 hover-sd-wiggle" />
                </div>
                <p
                  className="text-[19px] font-extrabold tabular-nums"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {age.label}
                </p>
                <p
                  className={`text-[13px] mt-1 ${
                    active ? 'text-[#E8EDE4]' : 'text-[#5C6459]'
                  }`}
                >
                  {age.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {mode === 'categories' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {finderConfig.learningGoals.map((goal) => {
            const active = selectedGoal === goal.id;
            return (
              <button
                key={goal.id}
                type="button"
                onClick={() => setSelectedGoal(active ? 'all' : goal.id)}
                className={`sd-card text-left rounded-2xl p-5 border ${
                  active
                    ? 'bg-[#496B4A] text-white border-[#496B4A]'
                    : 'bg-[#E8EDE4] text-[#343B32] border-[#D3DEC9] hover:border-[#496B4A]'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/90 flex items-center justify-center mb-3">
                  <LearningGoalIllustration id={goal.id} className="w-8 h-8 hover-sd-wiggle" />
                </div>
                <p
                  className="text-[17px] font-bold"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {goal.label}
                </p>
                <p
                  className={`text-[13px] mt-1 ${
                    active ? 'text-[#E8EDE4]' : 'text-[#4C5449]'
                  }`}
                >
                  {goal.shortDesc}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Search + Sort bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#5C6459] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.catalog.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E5DACB] text-[14px] text-[#343B32] outline-none focus:border-[#496B4A]"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowMobileFilters((v) => !v)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DACB] text-[13px] font-medium text-[#343B32]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{t.catalog.filterBtn}</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            aria-label={t.catalog.sortLabel}
            className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E5DACB] text-[13px] font-medium text-[#343B32] outline-none focus:border-[#496B4A]"
          >
            <option value="relevance">{t.catalog.sortFeatured}</option>
            <option value="price-asc">{t.catalog.sortPriceAsc}</option>
            <option value="price-desc">{t.catalog.sortPriceDesc}</option>
          </select>
        </div>
      </div>

      {/* Main layout: Sidebar Filters + Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside
          className={`lg:col-span-3 bg-white border border-[#E5DACB] rounded-xl p-5 space-y-6 sd-shadow-sm ${
            showMobileFilters ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between">
            <h2
              className="text-[16px] font-bold text-[#343B32]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.catalog.filterBtn}
            </h2>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#496B4A] hover:underline"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{t.common.clear}</span>
              </button>
            )}
          </div>

          {/* Age */}
          <div>
            <h3 className="text-[13px] font-semibold text-[#343B32] mb-2.5">{t.catalog.ageLabel}</h3>
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => setSelectedAge('all')}
                className={`w-full text-left px-3 py-1.5 rounded-lg text-[13px] transition-colors ${
                  selectedAge === 'all'
                    ? 'bg-[#E8EDE4] text-[#496B4A] font-semibold'
                    : 'text-[#4C5449] hover:bg-[#FAF5EE]'
                }`}
              >
                {t.catalog.allAges}
              </button>
              {finderConfig.ageRanges.map((age) => (
                <button
                  key={age.id}
                  type="button"
                  onClick={() => setSelectedAge(age.id)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg text-[13px] transition-colors ${
                    selectedAge === age.id
                      ? 'bg-[#E8EDE4] text-[#496B4A] font-semibold'
                      : 'text-[#4C5449] hover:bg-[#FAF5EE]'
                  }`}
                >
                  {age.label}
                </button>
              ))}
            </div>
          </div>

          {/* Learning Goals */}
          <div className="pt-4 border-t border-[#F0E6D8]">
            <h3 className="text-[13px] font-semibold text-[#343B32] mb-2.5">
              {t.catalog.learningGoalLabel}
            </h3>
            <select
              value={selectedGoal}
              onChange={(e) => setSelectedGoal(e.target.value as LearningGoalId | 'all')}
              className="w-full px-3 py-2 rounded-lg bg-[#FAF5EE] border border-[#E5DACB] text-[13px] text-[#343B32] outline-none"
            >
              <option value="all">{t.catalog.allGoals}</option>
              {finderConfig.learningGoals.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>

          {/* Product Category */}
          <div className="pt-4 border-t border-[#F0E6D8]">
            <h3 className="text-[13px] font-semibold text-[#343B32] mb-2.5">
              {t.catalog.categoryLabel}
            </h3>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as ProductCategoryId | 'all')}
              className="w-full px-3 py-2 rounded-lg bg-[#FAF5EE] border border-[#E5DACB] text-[13px] text-[#343B32] outline-none"
            >
              <option value="all">{t.catalog.allCategories}</option>
              {localizedCategories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* Price Band */}
          <div className="pt-4 border-t border-[#F0E6D8]">
            <h3 className="text-[13px] font-semibold text-[#343B32] mb-2.5">
              {t.catalog.priceRangeLabel}
            </h3>
            <div className="space-y-1.5 text-[13px]">
              {[
                { id: 'all', label: t.catalog.priceAll },
                { id: 'under-300', label: t.catalog.priceUnder300 },
                { id: '300-500', label: t.catalog.price300to500 },
                { id: 'over-500', label: t.catalog.priceOver500 },
              ].map((band) => (
                <button
                  key={band.id}
                  type="button"
                  onClick={() => setPriceBand(band.id as typeof priceBand)}
                  className={`w-full text-left px-3 py-1.5 rounded-lg transition-colors ${
                    priceBand === band.id
                      ? 'bg-[#E8EDE4] text-[#496B4A] font-semibold'
                      : 'text-[#4C5449] hover:bg-[#FAF5EE]'
                  }`}
                >
                  {band.label}
                </button>
              ))}
            </div>
          </div>

          {/* Availability */}
          <div className="pt-4 border-t border-[#F0E6D8]">
            <label className="flex items-center gap-2.5 text-[13px] text-[#343B32] cursor-pointer">
              <input
                type="checkbox"
                checked={onlyInStock}
                onChange={(e) => setOnlyInStock(e.target.checked)}
                className="w-4 h-4 accent-[#496B4A]"
              />
              <span>{t.catalog.inStockOnly}</span>
            </label>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          <div className="flex items-center justify-between mb-4 text-[13px] text-[#5C6459]">
            <span className="tabular-nums">{t.catalog.resultsCount(filteredProducts.length)}</span>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-[#496B4A] font-medium hover:underline"
              >
                {t.catalog.clearFilters}
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#E5DACB] rounded-2xl p-10 text-center">
              <EmptySearchIllustration className="w-48 h-40 mx-auto mb-3 animate-sd-float" />
              <h3
                className="text-[19px] font-bold text-[#343B32]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t.catalog.emptyTitle}
              </h3>
              <p className="mt-2 text-[14px] text-[#5C6459] max-w-md mx-auto">
                {t.catalog.emptyDesc}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
                >
                  {t.catalog.emptyCtaReset}
                </button>
                <Link
                  to="/toy-finder"
                  className="px-5 py-2.5 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold hover:bg-[#E8EDE4]"
                >
                  {t.catalog.emptyCtaFinder}
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
