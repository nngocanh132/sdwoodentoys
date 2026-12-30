import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, ChevronDown, ShoppingBag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { ASSET_IMAGES } from '../data/seed';
import { localizeBlog, localizeCampaign, localizeProduct } from '../i18n/contentEn';
import { formatVND } from '../lib/format';
import { Link } from '../lib/router';

export const CampaignMG026Page: React.FC = () => {
  const { state, addToCart, requestBuyNow, trackEvent } = useStore();
  const { lang, t } = useLanguage();
  const campaign = localizeCampaign(state.campaign, lang);
  const rawHeroProduct = state.products.find((p) => p.isHeroSku || p.sku === 'MG026');
  const heroProduct = rawHeroProduct ? localizeProduct(rawHeroProduct, lang) : undefined;
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeImg, setActiveImg] = useState(ASSET_IMAGES.mg026);

  useEffect(() => {
    trackEvent('mg026_view', 'Xem trang chiến dịch MG026', '/campaign/mg026');
  }, [trackEvent]);

  useEffect(() => {
    document.title = campaign.seoTitle;
    return () => {
      document.title = t.meta.title;
    };
  }, [campaign.seoTitle, t.meta.title]);

  const relatedPosts = state.blogPosts
    .filter(
      (b) => b.published && (b.relatedProductIds.includes(heroProduct?.id ?? '') || b.id === 'blog-5')
    )
    .map((p) => localizeBlog(p, lang));

  const handleBuyNow = () => {
    if (!heroProduct) return;
    requestBuyNow(heroProduct.id, 1);
  };

  return (
    <div>
      {/* Campaign Hero */}
      <section className="bg-[#F5EBDD] border-b border-[#E5DACB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[13px] font-semibold text-[#A67B4F]">
                {t.campaign.kicker} {campaign.sku}
              </p>

              <h1
                className="text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold leading-[1.15] text-[#343B32]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {campaign.headline}
              </h1>

              <p className="text-[16px] leading-relaxed text-[#4C5449]">{campaign.subheadline}</p>

              {heroProduct && (
                <div className="bg-white border border-[#E5DACB] rounded-xl p-4 inline-flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-[22px] font-extrabold text-[#496B4A] tabular-nums">
                    {formatVND(heroProduct.price, lang)}
                  </span>
                  <span className="text-[12px] text-[#5C6459]">
                    {lang === 'vi' ? 'Giá bán' : 'Retail price'}
                  </span>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {heroProduct && (
                  <>
                    <button
                      type="button"
                      onClick={() => addToCart(heroProduct.id, 1)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
                    >
                      <ShoppingBag className="w-4 h-4" />
                      <span>{campaign.ctaLabel}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleBuyNow}
                      className="px-6 py-3 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold hover:bg-[#E8EDE4]"
                    >
                      {t.productDetail.buyNow}
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <div className="relative rounded-2xl overflow-hidden border border-[#E5DACB] bg-white">
                <img
                  src={activeImg}
                  alt={heroProduct?.name ?? 'MG026'}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
              <div className="flex gap-3">
                {[ASSET_IMAGES.mg026, ASSET_IMAGES.hero, ASSET_IMAGES.blocks].map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImg(img)}
                    className={`w-24 aspect-[4/3] rounded-xl overflow-hidden border-2 ${
                      activeImg === img ? 'border-[#496B4A]' : 'border-[#E5DACB]'
                    }`}
                  >
                    <img
                      src={img}
                      alt={lang === 'vi' ? `Hình ảnh MG026 góc ${i + 1}` : `MG026 view ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Story & Offer Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              label: lang === 'vi' ? 'Thấu hiểu phụ huynh' : 'Parent insight',
              text: campaign.customerInsight,
            },
            { label: t.campaign.bigIdeaLabel, text: campaign.bigIdea },
            { label: t.campaign.keyMessageLabel, text: campaign.keyMessage },
            { label: t.campaign.offerLabel, text: campaign.offer },
            {
              label: lang === 'vi' ? 'Thời gian áp dụng' : 'Availability',
              text: campaign.period,
            },
            { label: t.campaign.audienceLabel, text: campaign.targetAudience },
          ].map((block) => (
            <div key={block.label} className="bg-white border border-[#E5DACB] rounded-xl p-5">
              <p className="text-[12px] font-semibold text-[#A67B4F] mb-2">{block.label}</p>
              <p className="text-[14px] leading-relaxed text-[#343B32]">{block.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Problem & Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#FAF5EE] border border-[#E5DACB] rounded-2xl p-7">
            <h2
              className="text-[22px] font-extrabold text-[#343B32] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.campaign.problemTitle}
            </h2>
            <ul className="space-y-3 text-[14px] text-[#4C5449]">
              {campaign.customerProblem.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C89B6D] mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#E8EDE4] border border-[#D3DEC9] rounded-2xl p-7">
            <h2
              className="text-[22px] font-extrabold text-[#343B32] mb-4"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.campaign.highlightsTitle}
            </h2>
            <ul className="space-y-3 text-[14px] text-[#343B32]">
              {campaign.verifiedHighlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#496B4A] shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <h2
          className="text-[24px] font-extrabold text-[#343B32] text-center mb-6"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.campaign.faqTitle}
        </h2>
        <div className="space-y-3">
          {campaign.faqs.map((faq, idx) => (
            <div
              key={faq.question}
              className="bg-white border border-[#E5DACB] rounded-xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left font-bold text-[15px] text-[#343B32]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#496B4A] shrink-0 transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-5 pb-4 text-[14px] leading-relaxed text-[#4C5449]">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <h2
            className="text-[22px] font-extrabold text-[#343B32] mb-5"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {lang === 'vi'
              ? 'Bài viết liên quan trong Góc học tập'
              : 'Related Learning Corner articles'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedPosts.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="bg-white border border-[#E5DACB] rounded-xl p-5 hover:border-[#496B4A] transition-colors flex flex-col"
              >
                <p className="text-[12px] text-[#5C6459] mb-1.5">{post.category}</p>
                <h3
                  className="text-[16px] font-bold text-[#343B32] mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {post.title}
                </h3>
                <p className="text-[13px] text-[#5C6459] line-clamp-2 mb-3">{post.excerpt}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-[13px] font-semibold text-[#496B4A]">
                  {t.blog.readMore} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
