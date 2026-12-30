import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import {
  localizeCategory,
  localizeProduct,
  localizeToyFinderConfig,
} from '../i18n/contentEn';
import { formatVND } from '../lib/format';
import { Link } from '../lib/router';

interface ProductDetailPageProps {
  slug: string;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ slug }) => {
  const { lang, t } = useLanguage();
  const { state, addToCart, requestBuyNow, trackEvent } = useStore();

  const rawProduct = state.products.find((p) => p.slug === slug && p.active);
  const product = rawProduct ? localizeProduct(rawProduct, lang) : undefined;
  const finderConfig = localizeToyFinderConfig(state.toyFinderConfig, lang);
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    rawProduct?.variants?.[0]?.id
  );
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<string | undefined>(
    product?.galleryUrls?.[0] ?? product?.imageUrl
  );

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants?.[0]?.id);
      setQuantity(1);
      setActiveImage(product.galleryUrls?.[0] ?? product.imageUrl);
      trackEvent('product_view', product.sku, `/products/${product.slug}`);
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1
          className="text-[26px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.productDetail.notFoundTitle}
        </h1>
        <p className="mt-2 text-[15px] text-[#5C6459]">
          {lang === 'en'
            ? 'This product may have been hidden or the link is no longer valid.'
            : 'Sản phẩm có thể đã được ẩn hoặc đường dẫn không còn hợp lệ.'}
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t.productDetail.notFoundCta}</span>
        </Link>
      </div>
    );
  }

  const chosenVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const effectivePrice = product.price + (chosenVariant?.priceDelta ?? 0);
  const availableStock = chosenVariant ? chosenVariant.stock : product.stock;
  const isOutOfStock = availableStock <= 0;

  const rawCategory = state.categories.find((c) => c.id === product.categoryId);
  const category = rawCategory ? localizeCategory(rawCategory, lang) : undefined;
  const goalLabels = product.learningGoals
    .map((id) => finderConfig.learningGoals.find((g) => g.id === id)?.label)
    .filter(Boolean);
  const playLabels = product.playPreferences
    .map((id) => finderConfig.playPreferences.find((p) => p.id === id)?.label)
    .filter(Boolean);

  const related = state.products
    .filter(
      (p) =>
        p.active &&
        p.id !== product.id &&
        (p.categoryId === product.categoryId ||
          p.ageRanges.some((a) => product.ageRanges.includes(a)))
    )
    .slice(0, 3);

  const handleBuyNow = () => {
    requestBuyNow(product.id, quantity, chosenVariant?.id);
  };

  const gallery =
    product.galleryUrls && product.galleryUrls.length > 0
      ? product.galleryUrls
      : product.imageUrl
      ? [product.imageUrl]
      : [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#5C6459] mb-6">
        <Link to="/" className="hover:text-[#496B4A]">
          {t.common.home}
        </Link>
        <span aria-hidden="true">/</span>
        <Link to="/shop" className="hover:text-[#496B4A]">
          {t.common.shop}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[#343B32] truncate">{product.name}</span>
      </div>

      {/* Main Split: Gallery Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-6 space-y-3 lg:sticky lg:top-24">
          <div className="rounded-2xl overflow-hidden border border-[#E5DACB] bg-white sd-card-static">
            <ProductVisual
              product={product}
              overrideUrl={activeImage}
              aspectClass="aspect-[4/3]"
              showIllustrativeLabel={false}
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {gallery.map((url, idx) => (
                <button
                  key={`${url}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(url)}
                  className={`w-24 aspect-[4/3] rounded-xl overflow-hidden border-2 shrink-0 transition-colors ${
                    activeImage === url ? 'border-[#496B4A]' : 'border-[#E5DACB]'
                  }`}
                >
                  <img
                    src={url}
                    alt={`${product.name} góc nhìn ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#5C6459] mb-2">
              <span className="tabular-nums font-medium">SKU: {product.sku}</span>
              <span aria-hidden="true">·</span>
              <span>{category?.label ?? (lang === 'en' ? 'Wooden toys' : 'Đồ chơi gỗ')}</span>
            </div>

            <h1
              className="text-[28px] sm:text-[34px] font-extrabold text-[#343B32] leading-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {product.name}
            </h1>

            <p className="mt-3 text-[26px] font-bold text-[#496B4A] tabular-nums">
              {formatVND(effectivePrice, lang)}
            </p>

            <p className="mt-1 text-[13px] text-[#5C6459]">
              {isOutOfStock
                ? t.productDetail.outOfStockLabel
                : t.productDetail.stockRemaining(availableStock)}
            </p>
          </div>

          <p className="text-[15px] leading-relaxed text-[#4C5449]">{product.description}</p>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div>
              <p className="text-[13px] font-semibold text-[#343B32] mb-2.5">
                {t.productDetail.selectVariant}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const selected = variant.id === selectedVariantId;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariantId(variant.id);
                        setQuantity(1);
                      }}
                      className={`px-4 py-2.5 rounded-xl text-[13px] font-medium border transition-colors ${
                        selected
                          ? 'bg-[#E8EDE4] border-[#496B4A] text-[#343B32]'
                          : 'bg-white border-[#E5DACB] text-[#4C5449] hover:border-[#A8B99B]'
                      }`}
                    >
                      {variant.label}
                      {variant.priceDelta > 0 ? ` (+${formatVND(variant.priceDelta, lang)})` : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Actions */}
          <div className="pt-2 space-y-3">
            <div className="flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center border border-[#D8CCB9] bg-white rounded-xl overflow-hidden">
                <button
                  type="button"
                  disabled={isOutOfStock || quantity <= 1}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label={t.productDetail.decreaseQtyAria}
                  className="w-10 h-11 inline-flex items-center justify-center text-[#343B32] hover:bg-[#FAF5EE] disabled:opacity-40"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-12 text-center text-[14px] font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  disabled={isOutOfStock || quantity >= availableStock}
                  onClick={() => setQuantity((q) => Math.min(availableStock, q + 1))}
                  aria-label={t.productDetail.increaseQtyAria}
                  className="w-10 h-11 inline-flex items-center justify-center text-[#343B32] hover:bg-[#FAF5EE] disabled:opacity-40"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={isOutOfStock}
                onClick={() => addToCart(product.id, quantity, chosenVariant?.id)}
                className="sd-btn sd-btn-primary flex-1 min-w-[170px] h-11 px-6 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#3A563B] disabled:bg-[#E0DBD2] disabled:text-[#7E7A72]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{isOutOfStock ? t.productDetail.outOfStockBtn : t.productDetail.addToCart}</span>
              </button>
            </div>

            {!isOutOfStock && (
              <button
                type="button"
                onClick={handleBuyNow}
                className="sd-btn w-full h-11 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold hover:bg-[#E8EDE4]"
              >
                {t.productDetail.buyNow}
              </button>
            )}
          </div>

          {/* Transparent specs table */}
          <div className="bg-white border border-[#E5DACB] rounded-xl divide-y divide-[#F0E6D8] text-[14px] sd-shadow-sm">
            {[
              { label: t.productDetail.specAge, value: product.ageLabel },
              {
                label: t.productDetail.learningGoalsHeading,
                value:
                  goalLabels.length > 0
                    ? goalLabels.join(', ')
                    : lang === 'en'
                    ? 'Updating'
                    : 'Chờ cập nhật',
              },
              {
                label: t.productDetail.playStylesHeading,
                value:
                  playLabels.length > 0
                    ? playLabels.join(', ')
                    : lang === 'en'
                    ? 'Updating'
                    : 'Chờ cập nhật',
              },
              { label: t.productDetail.specMaterials, value: product.materials },
              { label: t.productDetail.specDimensions, value: product.dimensions },
              ...(product.pieceCount
                ? [{ label: t.productDetail.specPieces, value: product.pieceCount }]
                : []),
              { label: t.productDetail.specSafety, value: product.safetyInfo },
            ].map((row) => (
              <div
                key={row.label}
                className="px-4 py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
              >
                <dt className="sm:col-span-4 font-medium text-[#5C6459]">{row.label}</dt>
                <dd className="sm:col-span-8 text-[#343B32]">{row.value}</dd>
              </div>
            ))}
          </div>

          {/* Delivery & Returns summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
            <Link
              to="/shipping"
              className="flex items-start gap-3 p-4 rounded-xl bg-[#F5EBDD] border border-[#E5DACB] hover:border-[#A8B99B] transition-colors"
            >
              <Truck className="w-4 h-4 text-[#496B4A] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#343B32]">
                  {lang === 'en' ? 'Standard shipping' : 'Giao hàng tiêu chuẩn'}
                </p>
                <p className="text-[#5C6459] mt-0.5">{t.productDetail.delivery1}</p>
              </div>
            </Link>
            <Link
              to="/returns"
              className="flex items-start gap-3 p-4 rounded-xl bg-[#F5EBDD] border border-[#E5DACB] hover:border-[#A8B99B] transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-[#496B4A] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#343B32]">{t.footer.returns}</p>
                <p className="text-[#5C6459] mt-0.5">{t.productDetail.delivery3}</p>
              </div>
            </Link>
          </div>

          <Link
            to="/toy-finder"
            className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#E8EDE4] border border-[#D3DEC9] text-[#343B32] hover:border-[#496B4A] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Compass className="w-5 h-5 text-[#496B4A] shrink-0" />
              <span className="text-[14px] font-medium">{t.productDetail.finderBannerTitle}</span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#496B4A] shrink-0" />
          </Link>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E5DACB]">
          <div className="flex items-center justify-between mb-6">
            <h2
              className="text-[22px] sm:text-[26px] font-extrabold text-[#343B32]"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {t.productDetail.relatedTitle}
            </h2>
            <Link to="/shop" className="text-[14px] font-semibold text-[#496B4A] hover:underline">
              {t.home.viewAll}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
