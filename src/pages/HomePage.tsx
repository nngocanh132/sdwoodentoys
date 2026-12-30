import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
} from 'lucide-react';
import {
  AgeRangeIllustration,
  LearningGoalIllustration,
  WoodenBirdIllustration,
  WoodenCloudIllustration,
  WoodenElephantIllustration,
  WoodenPuzzlePattern,
  WoodenRainbowIllustration,
  WoodenStarIllustration,
} from '../components/PlayfulDecor';
import { ProductCard } from '../components/ProductCard';
import { RevealSection } from '../components/RevealSection';
import { ASSET_IMAGES } from '../data/seed';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import {
  localizeBlog,
  localizeCampaign,
  localizeProduct,
  localizeToyFinderConfig,
} from '../i18n/contentEn';
import { formatDateVN, formatVND } from '../lib/format';
import { Link } from '../lib/router';

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const { state, subscribeNewsletter, trackEvent } = useStore();
  const [email, setEmail] = useState('');
  const [newsFeedback, setNewsFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  useEffect(() => {
    trackEvent('page_view', 'Trang chủ', '/');
  }, [trackEvent]);

  const activeProducts = state.products.filter((p) => p.active);
  const featuredProducts = activeProducts.filter((p) => p.featured).slice(0, 6);
  const rawHeroProduct = activeProducts.find((p) => p.isHeroSku || p.sku === 'MG026');
  const heroProduct = rawHeroProduct ? localizeProduct(rawHeroProduct, lang) : undefined;
  const campaign = localizeCampaign(state.campaign, lang);
  const finderConfig = localizeToyFinderConfig(state.toyFinderConfig, lang);
  const recentPosts = state.blogPosts
    .filter((b) => b.published)
    .slice(0, 3)
    .map((p) => localizeBlog(p, lang));

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email, 'homepage');
    setNewsFeedback(res);
    if (res.ok) setEmail('');
  };

  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="relative overflow-hidden bg-[#F5EBDD] border-b border-[#E5DACB]">
        {/* Soft organic decorative shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#E8EDE4]/65 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 right-8 w-80 h-80 rounded-full bg-white/45 blur-2xl"
        />
        <WoodenStarIllustration
          className="pointer-events-none hidden lg:block absolute top-10 left-[44%] w-7 h-7 animate-sd-float opacity-85"
          color="#C89B6D"
        />
        <WoodenCloudIllustration
          className="pointer-events-none hidden xl:block absolute bottom-8 left-[40%] w-16 h-10 animate-sd-float-delayed opacity-85"
          color="#FFFFFF"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2.5">
                <WoodenBirdIllustration className="w-10 h-9 hover-sd-wiggle shrink-0" />
                <p className="text-[13px] font-medium text-[#496B4A]">
                  {lang === 'en'
                    ? 'SD Wooden Toys · Direct to Home'
                    : 'SD Wooden Toys · Mua sắm trực tiếp'}
                </p>
              </div>

              <h1
                className="text-[clamp(2.15rem,4vw,3.35rem)] font-extrabold leading-[1.12] tracking-tight text-[#343B32]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {lang === 'en'
                  ? 'Smart Play – Everyday Discovery.'
                  : 'Chơi thông minh – Khám phá mỗi ngày.'}
              </h1>

              <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#4C5449] max-w-xl">
                {lang === 'en'
                  ? 'Explore educational wooden toys thoughtfully matched to your child’s age, play style, and learning goals.'
                  : 'Khám phá thế giới đồ chơi gỗ giáo dục và tìm lựa chọn phù hợp với độ tuổi, sở thích và nhu cầu học tập của trẻ.'}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/shop"
                  className="sd-btn sd-btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#496B4A] text-white text-[15px] font-semibold hover:bg-[#3A563B] whitespace-nowrap"
                >
                  <span>{t.home.heroSecondaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/toy-finder"
                  className="sd-btn inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-transparent text-[#496B4A] border border-[#496B4A] text-[15px] font-semibold hover:bg-[#E8EDE4] whitespace-nowrap"
                >
                  <Compass className="w-4 h-4" />
                  <span>{t.home.heroPrimaryCta}</span>
                </Link>
              </div>

              <div className="pt-4 border-t border-[#E1D4C2] flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#5C6459]">
                <span>{lang === 'en' ? 'Organized by age group' : 'Phân loại theo độ tuổi'}</span>
                <span>{lang === 'en' ? 'Matched by learning goals' : 'Gợi ý theo mục tiêu học tập'}</span>
                <span>{lang === 'en' ? 'Easy online ordering' : 'Mua sắm trực tuyến thuận tiện'}</span>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <WoodenCloudIllustration
                className="pointer-events-none hidden sm:block absolute -top-5 right-6 z-10 w-16 h-10 animate-sd-float opacity-95"
                color="#E8EDE4"
              />
              <WoodenStarIllustration
                className="pointer-events-none hidden sm:block absolute -bottom-4 -left-4 z-10 w-9 h-9 animate-sd-float-delayed"
                color="#C89B6D"
              />
              <div className="relative rounded-3xl overflow-hidden border border-[#E1D4C2] bg-white sd-card-static">
                <img
                  src={ASSET_IMAGES.hero}
                  alt={
                    lang === 'en'
                      ? 'SD Wooden Toys educational collection'
                      : 'Bộ sưu tập đồ chơi gỗ giáo dục SD Wooden Toys'
                  }
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Age */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2
              className="text-[26px] sm:text-[32px] font-extrabold text-[#343B32] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {lang === 'en' ? 'Shop toys by age' : 'Chọn đồ chơi theo độ tuổi'}
            </h2>
            <p className="mt-1.5 text-[15px] text-[#5C6459] max-w-2xl">
              {lang === 'en'
                ? 'Age-grouped picks help parents narrow down suitable toys quickly and confidently.'
                : 'Gợi ý theo từng nhóm tuổi giúp phụ huynh thu hẹp lựa chọn nhanh chóng và phù hợp hơn.'}
            </p>
          </div>
          <Link
            to="/shop/age"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#496B4A] hover:underline whitespace-nowrap shrink-0"
          >
            <span>{lang === 'en' ? 'Browse by age' : 'Xem trang theo độ tuổi'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {finderConfig.ageRanges.map((age, idx) => {
            const count = activeProducts.filter((p) => p.ageRanges.includes(age.id)).length;
            return (
              <Link
                key={age.id}
                to={`/shop?age=${age.id}`}
                className={`group sd-card rounded-2xl p-6 border ${
                  idx % 2 === 0
                    ? 'bg-[#E8EDE4] border-[#D3DEC9]'
                    : 'bg-[#F5EBDD] border-[#E5DACB]'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/80 border border-[#E5DACB]/70 flex items-center justify-center shrink-0">
                    <AgeRangeIllustration id={age.id} className="w-11 h-11 hover-sd-wiggle" />
                  </div>
                  <span className="text-[12px] text-[#5C6459] tabular-nums pt-1">
                    {lang === 'en' ? `${count} items` : `${count} mẫu`}
                  </span>
                </div>
                <span
                  className="block text-[22px] font-extrabold text-[#496B4A] tabular-nums mb-1.5"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {age.label}
                </span>
                <p className="text-[14px] leading-relaxed text-[#4C5449] mb-5">{age.subtitle}</p>
                <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#496B4A] group-hover:translate-x-0.5 transition-transform">
                  {lang === 'en' ? 'View picks' : 'Xem lựa chọn'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </RevealSection>

      {/* 3. Shop by Learning Goals */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2
              className="text-[26px] sm:text-[32px] font-extrabold text-[#343B32] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {lang === 'en' ? 'Explore by learning goal' : 'Khám phá theo mục tiêu học tập'}
            </h2>
            <p className="mt-1.5 text-[15px] text-[#5C6459] max-w-2xl">
              {lang === 'en'
                ? 'Every product clearly lists its target skills so families can pick with ease.'
                : 'Mỗi sản phẩm được gắn nhãn mục tiêu rõ ràng để phụ huynh dễ dàng chọn theo sở thích của trẻ.'}
            </p>
          </div>
          <Link
            to="/shop/categories"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#496B4A] hover:underline whitespace-nowrap shrink-0"
          >
            <span>{lang === 'en' ? 'All goals' : 'Tất cả mục tiêu'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {finderConfig.learningGoals.map((goal) => {
            const count = activeProducts.filter((p) => p.learningGoals.includes(goal.id)).length;
            return (
              <Link
                key={goal.id}
                to={`/shop?goal=${goal.id}`}
                className="group sd-card bg-white border border-[#E5DACB] rounded-2xl p-5 flex items-start gap-4 hover:border-[#A8B99B]"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FAF5EE] border border-[#EFE4D4] flex items-center justify-center shrink-0">
                  <LearningGoalIllustration id={goal.id} className="w-9 h-9 hover-sd-wiggle" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className="text-[16px] font-bold text-[#343B32] group-hover:text-[#496B4A] transition-colors"
                      style={{ fontFamily: 'var(--font-heading)' }}
                    >
                      {goal.label}
                    </h3>
                    <span className="text-[12px] text-[#5C6459] tabular-nums shrink-0">
                      {lang === 'en' ? `${count} items` : `${count} sản phẩm`}
                    </span>
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#5C6459]">
                    {goal.shortDesc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </RevealSection>

      {/* Subtle wooden puzzle divider */}
      <div className="max-w-xs mx-auto pt-12 opacity-80">
        <WoodenPuzzlePattern />
      </div>

      {/* 4. Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2
              className="text-[26px] sm:text-[32px] font-extrabold text-[#343B32] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.home.featuredTitle}
            </h2>
            <p className="mt-1.5 text-[15px] text-[#5C6459]">
              {t.home.featuredSubtitle}
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#496B4A] hover:underline whitespace-nowrap shrink-0"
          >
            <span>
              {lang === 'en'
                ? `View full catalog (${activeProducts.length})`
                : `Xem toàn bộ danh mục (${activeProducts.length})`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. MG026 Featured Campaign */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="bg-white border border-[#E5DACB] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch sd-card-static">
          <div className="lg:col-span-6 relative bg-[#F5EBDD]">
            <img
              src={ASSET_IMAGES.mg026}
              alt={heroProduct?.name ?? 'MG026'}
              referrerPolicy="no-referrer"
              className="w-full h-full min-h-[300px] max-h-[460px] object-cover"
            />
          </div>

          <div className="lg:col-span-6 p-8 lg:p-12 flex flex-col justify-center">
            <p className="text-[13px] font-semibold text-[#A67B4F] mb-2">
              {t.campaign.kicker} {campaign.sku}
            </p>
            <h2
              className="text-[26px] sm:text-[32px] font-extrabold text-[#343B32] leading-tight mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {campaign.headline}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4C5449] mb-5">
              {campaign.subheadline}
            </p>

            <div className="bg-[#FAF5EE] border border-[#E5DACB] rounded-xl p-4 mb-6 space-y-1.5 text-[13px] text-[#4C5449]">
              <p>
                <span className="font-semibold text-[#343B32]">{t.home.mg026OfferPrefix} </span>
                {campaign.offer}
              </p>
              {heroProduct && (
                <p className="tabular-nums">
                  <span className="font-semibold text-[#343B32]">
                    {lang === 'en' ? 'Price: ' : 'Giá bán: '}
                  </span>
                  {formatVND(heroProduct.price, lang)}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/campaign/mg026"
                className="sd-btn sd-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
              >
                <span>{t.nav.campaign}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              {heroProduct && (
                <Link
                  to={`/products/${heroProduct.slug}`}
                  className="sd-btn inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold hover:bg-[#E8EDE4]"
                >
                  <span>{t.productCard.viewDetail}</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 6. SD Toy Finder Introduction */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="relative overflow-hidden bg-[#E8EDE4] border border-[#D3DEC9] rounded-3xl p-8 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center sd-card-static">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 w-56 h-56 rounded-full bg-white/40 blur-2xl"
          />
          <WoodenRainbowIllustration className="pointer-events-none hidden sm:block absolute top-6 right-8 w-20 h-14 opacity-90 hover-sd-wiggle" />
          <WoodenStarIllustration
            className="pointer-events-none hidden sm:block absolute bottom-5 right-10 w-6 h-6 animate-sd-float opacity-80"
            color="#C89B6D"
          />

          <div className="relative lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <WoodenBirdIllustration className="w-9 h-8 hover-sd-wiggle shrink-0" />
              <p className="text-[13px] font-semibold text-[#496B4A]">
                {t.home.finderBannerKicker}
              </p>
            </div>
            <h2
              className="text-[28px] sm:text-[34px] font-extrabold text-[#343B32] leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.home.finderBannerTitle}
            </h2>
            <p className="text-[15px] leading-relaxed text-[#4C5449] max-w-xl">
              {t.home.finderBannerDesc}
            </p>
            <p className="text-[13px] text-[#5C6459]">{t.home.finderBannerNote}</p>
            <div className="pt-2">
              <Link
                to="/toy-finder"
                className="sd-btn sd-btn-primary inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#496B4A] text-white text-[15px] font-semibold hover:bg-[#3A563B]"
              >
                <span>{t.home.finderBannerCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            {(lang === 'en'
              ? [
                  { step: '01', title: 'Age group', desc: 'Filter for your child’s stage.' },
                  { step: '02', title: 'Learning goals', desc: 'Pick skills to nurture.' },
                  { step: '03', title: 'Play style', desc: 'Prioritize how they play.' },
                  { step: '04', title: 'Budget', desc: 'Match your family’s range.' },
                ]
              : [
                  { step: '01', title: 'Chọn độ tuổi', desc: 'Lọc đúng theo giai đoạn của bé.' },
                  { step: '02', title: 'Mục tiêu học tập', desc: 'Chọn kỹ năng muốn rèn luyện.' },
                  { step: '03', title: 'Hình thức chơi', desc: 'Ưu tiên cách chơi bé yêu thích.' },
                  { step: '04', title: 'Ngân sách dự kiến', desc: 'Phù hợp mức chi của gia đình.' },
                ]
            ).map((item) => (
              <div
                key={item.step}
                className="bg-white/95 border border-[#D3DEC9] rounded-xl p-4 sd-shadow-sm"
              >
                <p
                  className="text-[12px] font-bold text-[#A67B4F] tabular-nums mb-1"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {lang === 'en' ? `Step ${item.step}` : `Bước ${item.step}`}
                </p>
                <p
                  className="text-[15px] font-bold text-[#343B32]"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {item.title}
                </p>
                <p className="text-[12px] text-[#5C6459] mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 7. Brand Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-y border-[#E5DACB] py-12 lg:py-16">
          <div className="lg:col-span-5">
            <h2
              className="text-[26px] sm:text-[32px] font-extrabold text-[#343B32] leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.home.brandStoryTitle}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-[15px] leading-relaxed text-[#4C5449]">
            <p>{t.home.brandStoryDesc}</p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#496B4A] hover:underline"
              >
                <span>{t.home.brandStoryCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Learning Corner */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2
              className="text-[26px] sm:text-[32px] font-extrabold text-[#343B32] tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.home.blogTitle}
            </h2>
            <p className="mt-1.5 text-[15px] text-[#5C6459]">{t.home.blogSubtitle}</p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#496B4A] hover:underline whitespace-nowrap shrink-0"
          >
            <span>
              {lang === 'en'
                ? `View all ${state.blogPosts.filter((b) => b.published).length} articles`
                : `Xem cả ${state.blogPosts.filter((b) => b.published).length} bài viết`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentPosts.map((post) => (
            <article
              key={post.id}
              className="group sd-card bg-white border border-[#E5DACB] rounded-xl overflow-hidden flex flex-col hover:border-[#C5D1B8]"
            >
              <Link to={`/blog/${post.slug}`} className="block overflow-hidden bg-[#F5EBDD]">
                <img
                  src={post.imageUrl ?? ASSET_IMAGES.blog}
                  alt={post.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full aspect-[16/10] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="p-5 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-[12px] text-[#5C6459] mb-2">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{formatDateVN(post.publishedAt, lang)}</span>
                </div>
                <Link
                  to={`/blog/${post.slug}`}
                  className="text-[17px] font-bold text-[#343B32] leading-snug group-hover:text-[#496B4A] transition-colors mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {post.title}
                </Link>
                <p className="text-[14px] text-[#5C6459] leading-relaxed line-clamp-2 mb-4">
                  {post.excerpt}
                </p>
                <Link
                  to={`/blog/${post.slug}`}
                  className="mt-auto inline-flex items-center gap-1 text-[13px] font-semibold text-[#496B4A] hover:underline"
                >
                  <span>{t.home.blogReadMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </RevealSection>

      {/* 9. Newsletter */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="relative overflow-hidden bg-[#F5EBDD] border border-[#E5DACB] rounded-3xl p-8 sm:p-12 text-center max-w-4xl mx-auto sd-card-static">
          <WoodenCloudIllustration
            className="pointer-events-none hidden md:block absolute top-5 left-6 w-16 h-10 animate-sd-float opacity-90"
            color="#FFFFFF"
          />
          <WoodenStarIllustration
            className="pointer-events-none hidden md:block absolute top-6 right-10 w-7 h-7 animate-sd-float-delayed"
            color="#C89B6D"
          />
          <WoodenElephantIllustration className="pointer-events-none hidden md:block absolute bottom-3 left-8 w-16 h-13 opacity-90" />

          <h2
            className="relative text-[24px] sm:text-[28px] font-extrabold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {lang === 'en'
              ? 'Get toy ideas and fresh Learning Corner articles'
              : 'Nhận gợi ý đồ chơi và bài viết mới từ Góc học tập'}
          </h2>
          <p className="relative mt-2 text-[15px] text-[#5C6459] max-w-xl mx-auto">
            {lang === 'en'
              ? 'Age-appropriate recommendations, new offers, and practical guides for parents and gift buyers.'
              : 'Nhận gợi ý đồ chơi theo độ tuổi, ưu đãi mới và bài viết hữu ích dành cho phụ huynh và người mua quà.'}
          </p>
          <form
            onSubmit={handleNewsletter}
            className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.footer.newsletterPlaceholder}
              aria-label={t.footer.newsletterLabel}
              className="flex-1 px-4 py-3 rounded-xl bg-white border border-[#D8CCB9] text-[14px] text-[#343B32] placeholder:text-[#8B8F85] outline-none focus:border-[#496B4A]"
            />
            <button
              type="submit"
              className="sd-btn sd-btn-primary px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B] whitespace-nowrap shrink-0"
            >
              {t.footer.newsletterSubmit}
            </button>
          </form>
          {newsFeedback && (
            <p
              className={`mt-3 text-[13px] font-medium ${
                newsFeedback.ok ? 'text-[#3A563B]' : 'text-[#8F4A4A]'
              }`}
            >
              {newsFeedback.message}
            </p>
          )}
        </div>
      </RevealSection>
    </div>
  );
};
