import React from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { Link } from '../lib/router';

const COLORS_VI = [
  { name: 'Forest', hex: '#496B4A', usage: 'Thương hiệu chính, nút CTA, tiêu đề nhấn, chân trang.' },
  { name: 'Sage', hex: '#A8B99B', usage: 'Nền phụ, bộ lọc, thẻ chọn SD Toy Finder.' },
  { name: 'Cream', hex: '#F5EBDD', usage: 'Nền chính, khu vực Hero, không gian nội dung.' },
  { name: 'Wood', hex: '#C89B6D', usage: 'Điểm nhấn khuyến mãi, chi tiết trang trí gỗ.' },
  { name: 'Charcoal', hex: '#343B32', usage: 'Văn bản nội dung, biểu tượng, thông tin sản phẩm.' },
];

const COLORS_EN = [
  { name: 'Forest', hex: '#496B4A', usage: 'Primary brand, CTA buttons, accent headings, footer.' },
  { name: 'Sage', hex: '#A8B99B', usage: 'Secondary surfaces, filters, SD Toy Finder cards.' },
  { name: 'Cream', hex: '#F5EBDD', usage: 'Main background, hero area, breathing room.' },
  { name: 'Wood', hex: '#C89B6D', usage: 'Promo highlights, warm wooden decorative accents.' },
  { name: 'Charcoal', hex: '#343B32', usage: 'Body text, icons, product details.' },
];

export const BrandKitPage: React.FC = () => {
  const { pushToast } = useStore();
  const { lang, t } = useLanguage();
  const colors = lang === 'en' ? COLORS_EN : COLORS_VI;

  const copyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    pushToast(lang === 'vi' ? `Đã sao chép mã màu ${hex}.` : `Copied color ${hex}.`, 'info');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div>
        <p className="text-[13px] font-semibold text-[#496B4A] mb-2">
          SD Wooden Toys · {t.brandKit.kicker}
        </p>
        <h1
          className="text-[30px] sm:text-[38px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.brandKit.title}
        </h1>
        <p className="mt-2 text-[15px] text-[#5C6459] max-w-2xl">{t.brandKit.subtitle}</p>
      </div>

      {/* Logo Showcase */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#FAF5EE] border border-[#E5DACB] rounded-2xl p-8 flex flex-col items-center justify-center gap-4">
          <BrandLogo variant="dark" />
          <p className="text-[12px] text-[#5C6459]">
            {lang === 'vi' ? 'Logo trên nền sáng (Cream)' : 'Logo on light surface (Cream)'}
          </p>
        </div>
        <div className="bg-[#496B4A] rounded-2xl p-8 flex flex-col items-center justify-center gap-4">
          <BrandLogo variant="light" />
          <p className="text-[12px] text-[#D7E0D1]">
            {lang === 'vi' ? 'Logo trên nền tối (Forest)' : 'Logo on dark surface (Forest)'}
          </p>
        </div>
      </section>

      {/* Official Palette */}
      <section className="space-y-4">
        <h2
          className="text-[24px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.brandKit.colorsTitle}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {colors.map((c) => (
            <div
              key={c.hex}
              className="bg-white border border-[#E5DACB] rounded-xl overflow-hidden flex flex-col"
            >
              <div className="h-24 w-full" style={{ backgroundColor: c.hex }} />
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className="font-bold text-[15px] text-[#343B32]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {c.name}
                  </p>
                  <button
                    type="button"
                    onClick={() => copyHex(c.hex)}
                    className="inline-flex items-center gap-1 text-[12px] font-mono text-[#496B4A] hover:underline"
                  >
                    <Copy className="w-3 h-3" />
                    {c.hex}
                  </button>
                </div>
                <p className="mt-2 text-[12px] text-[#5C6459] leading-relaxed">{c.usage}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Typography */}
      <section className="bg-white border border-[#E5DACB] rounded-2xl p-6 sm:p-8 space-y-5">
        <h2
          className="text-[24px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.brandKit.typographyTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FAF5EE] rounded-xl p-5">
            <p className="text-[12px] text-[#A67B4F] font-semibold mb-2">
              {t.brandKit.headingFontDesc}
            </p>
            <p
              className="text-[28px] font-extrabold text-[#343B32] leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {lang === 'vi'
                ? 'Chơi thông minh – Khám phá mỗi ngày.'
                : 'Smart play – Discover every day.'}
            </p>
          </div>
          <div className="bg-[#FAF5EE] rounded-xl p-5">
            <p className="text-[12px] text-[#A67B4F] font-semibold mb-2">
              {t.brandKit.bodyFontDesc}
            </p>
            <p className="text-[15px] leading-relaxed text-[#4C5449]">
              {lang === 'vi'
                ? 'Giúp phụ huynh dễ dàng khám phá đồ chơi gỗ giáo dục thông qua thông tin rõ ràng, phân loại theo độ tuổi và công cụ gợi ý quy tắc SD Toy Finder.'
                : 'Helping parents easily discover educational wooden toys through clear specs, age-based organization, and the rule-based SD Toy Finder.'}
            </p>
          </div>
        </div>
      </section>

      {/* Sitemap */}
      <section className="space-y-4">
        <h2
          className="text-[24px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {lang === 'vi' ? 'Sơ đồ cấu trúc trang' : 'Storefront Sitemap'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-[13px]">
          {[
            {
              group: lang === 'vi' ? 'Cửa hàng chính' : 'Main Storefront',
              links: [
                { label: t.common.home, to: '/' },
                { label: t.footer.allProducts, to: '/shop' },
                { label: lang === 'vi' ? 'Theo độ tuổi' : 'Shop by age', to: '/shop/age' },
                {
                  label: lang === 'vi' ? 'Theo mục tiêu học tập' : 'By learning goal',
                  to: '/shop/categories',
                },
                {
                  label: lang === 'vi' ? 'Chi tiết MG026' : 'MG026 detail',
                  to: '/products/mg026-san-pham-chu-luc',
                },
              ],
            },
            {
              group: lang === 'vi' ? 'Tính năng & Nội dung' : 'Features & Content',
              links: [
                { label: t.common.toyFinder, to: '/toy-finder' },
                { label: t.footer.featuredMg026, to: '/campaign/mg026' },
                { label: t.common.blog, to: '/blog' },
                { label: t.common.about, to: '/about' },
              ],
            },
            {
              group: lang === 'vi' ? 'Mua sắm & Tài khoản' : 'Shopping & Account',
              links: [
                { label: t.common.cart, to: '/cart' },
                { label: lang === 'vi' ? 'Thanh toán' : 'Checkout', to: '/checkout' },
                { label: t.common.account, to: '/account' },
                { label: t.nav.orders, to: '/account/orders' },
              ],
            },
            {
              group: lang === 'vi' ? 'Chính sách & Quản trị' : 'Policies & Admin',
              links: [
                { label: t.footer.privacy, to: '/privacy' },
                { label: t.footer.returns, to: '/returns' },
                { label: t.footer.shipping, to: '/shipping' },
                { label: t.footer.dispute, to: '/dispute-resolution' },
                { label: lang === 'vi' ? 'Quản trị cửa hàng' : 'Store Admin', to: '/admin' },
              ],
            },
          ].map((col) => (
            <div key={col.group} className="bg-white border border-[#E5DACB] rounded-xl p-5">
              <p
                className="font-bold text-[15px] text-[#343B32] mb-3"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {col.group}
              </p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="text-[#496B4A] hover:underline inline-flex items-center gap-1"
                    >
                      <span>{l.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Design Principles */}
      <section className="bg-[#E8EDE4] border border-[#D3DEC9] rounded-2xl p-6 space-y-4">
        <h2
          className="text-[20px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.brandKit.principlesTitle}
        </h2>
        <ul className="space-y-2.5 text-[14px] text-[#343B32]">
          {[t.brandKit.principle1, t.brandKit.principle2, t.brandKit.principle3].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Check className="w-4 h-4 text-[#496B4A] shrink-0 mt-1" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
