import React, { useState } from 'react';
import { ArrowRight, Minus, Plus, Tag, Trash2 } from 'lucide-react';
import { EmptyCartIllustration } from '../components/PlayfulDecor';
import { ProductVisual } from '../components/ProductVisual';
import { useLanguage } from '../context/LanguageContext';
import { FREE_SHIPPING_THRESHOLD, useStore } from '../context/StoreContext';
import { localizeProduct } from '../i18n/contentEn';
import { formatVND } from '../lib/format';
import { Link } from '../lib/router';

export const CartPage: React.FC = () => {
  const {
    state,
    cartTotals,
    updateCartQty,
    removeFromCart,
    applyDiscountCode,
    removeDiscountCode,
  } = useStore();
  const { lang, t } = useLanguage();

  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; message: string } | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyDiscountCode(promoInput);
    setPromoMsg(res);
    if (res.ok) setPromoInput('');
  };

  if (cartTotals.items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center">
        <EmptyCartIllustration className="w-48 h-40 mx-auto mb-3 animate-sd-float" />
        <h1
          className="text-[28px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.cart.emptyTitle}
        </h1>
        <p className="mt-2 text-[15px] text-[#5C6459] max-w-md mx-auto">
          {t.cart.emptyDesc}
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/shop"
            className="px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
          >
            {t.cart.emptyShopCta}
          </Link>
          <Link
            to="/toy-finder"
            className="px-6 py-3 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold hover:bg-[#E8EDE4]"
          >
            {t.cart.emptyFinderCta}
          </Link>
        </div>
      </div>
    );
  }

  const shippingProgress = Math.min(
    100,
    Math.round((cartTotals.totalBeforeShipping / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const estimatedFinal = cartTotals.totalBeforeShipping + cartTotals.standardShippingFee;

  const activeCodes = state.discounts
    .filter((d) => d.active)
    .map((d) => d.code)
    .join(', ');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <div className="mb-8">
        <div className="flex items-center gap-2 text-[13px] text-[#5C6459] mb-2">
          <Link to="/" className="hover:text-[#496B4A]">
            {t.common.home}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#343B32]">{t.common.cart}</span>
        </div>
        <h1
          className="text-[28px] sm:text-[34px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.cart.title} ({cartTotals.itemCount})
        </h1>
      </div>

      {/* Free shipping progress */}
      <div className="bg-[#E8EDE4] border border-[#D3DEC9] rounded-xl p-4 mb-8 sd-shadow-sm">
        <div className="flex items-center justify-between text-[13px] font-medium text-[#343B32] mb-2">
          {cartTotals.freeShippingRemaining > 0 ? (
            <span>
              {t.cart.freeShippingProgress(formatVND(cartTotals.freeShippingRemaining, lang))}
            </span>
          ) : (
            <span className="text-[#3A563B]">{t.cart.freeShippingUnlocked}</span>
          )}
          <span className="tabular-nums text-[#5C6459]">{shippingProgress}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/80 overflow-hidden">
          <div
            className="h-full bg-[#496B4A] transition-all duration-300"
            style={{ width: `${shippingProgress}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cartTotals.items.map((row) => {
            const locProduct = localizeProduct(row.product, lang);
            const locVariantLabel = row.item.variantId
              ? locProduct.variants?.find((v) => v.id === row.item.variantId)?.label ??
                row.variantLabel
              : row.variantLabel;
            return (
              <div
                key={`${row.item.productId}-${row.item.variantId ?? 'base'}`}
                className="bg-white border border-[#E5DACB] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row gap-4 sm:items-center sd-shadow-sm transition-shadow hover:shadow-md"
              >
                <Link
                  to={`/products/${row.product.slug}`}
                  className="w-full sm:w-28 shrink-0 rounded-lg overflow-hidden"
                >
                  <ProductVisual product={locProduct} aspectClass="aspect-[4/3]" />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="text-[12px] text-[#5C6459] mb-1">
                    {row.product.sku}
                    {locVariantLabel ? ` · ${locVariantLabel}` : ''}
                  </div>
                  <Link
                    to={`/products/${row.product.slug}`}
                    className="text-[16px] font-bold text-[#343B32] hover:text-[#496B4A]"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {locProduct.name}
                  </Link>
                  <p className="mt-1 text-[14px] font-semibold text-[#496B4A] tabular-nums">
                    {formatVND(row.unitPrice, lang)}
                  </p>
                  {row.maxStock <= 3 && (
                    <p className="mt-0.5 text-[12px] text-[#A67B4F]">
                      {t.cart.stockLimitHint(row.maxStock)}
                    </p>
                  )}
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F0E6D8]">
                  <div className="inline-flex items-center border border-[#D8CCB9] rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQty(row.item.productId, row.item.quantity - 1, row.item.variantId)
                      }
                      aria-label={t.productDetail.decreaseQtyAria}
                      className="w-9 h-9 inline-flex items-center justify-center hover:bg-[#FAF5EE]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center text-[14px] font-semibold tabular-nums">
                      {row.item.quantity}
                    </span>
                    <button
                      type="button"
                      disabled={row.item.quantity >= row.maxStock}
                      onClick={() =>
                        updateCartQty(row.item.productId, row.item.quantity + 1, row.item.variantId)
                      }
                      aria-label={t.productDetail.increaseQtyAria}
                      className="w-9 h-9 inline-flex items-center justify-center hover:bg-[#FAF5EE] disabled:opacity-40"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-[15px] font-bold text-[#343B32] tabular-nums">
                      {formatVND(row.lineTotal, lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeFromCart(row.item.productId, row.item.variantId)}
                      aria-label={t.cart.removeItem}
                      className="p-1.5 text-[#7A6F64] hover:text-[#8F4A4A] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="pt-2">
            <Link
              to="/shop"
              className="text-[14px] font-semibold text-[#496B4A] hover:underline"
            >
              ← {t.cart.continueShopping}
            </Link>
          </div>
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 bg-white border border-[#E5DACB] rounded-2xl p-6 space-y-5 lg:sticky lg:top-24 sd-card-static">
          <h2
            className="text-[19px] font-extrabold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.cart.summaryTitle}
          </h2>

          {/* Promo code */}
          <form onSubmit={handleApplyPromo} className="space-y-2">
            <label className="text-[13px] font-medium text-[#343B32] flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#A67B4F]" />
              <span>{t.cart.discountLabel}</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder={t.cart.discountPlaceholder}
                className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-[#D8CCB9] text-[13px] uppercase outline-none focus:border-[#496B4A]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-[#F5EBDD] border border-[#C89B6D] text-[#343B32] text-[13px] font-semibold hover:bg-[#EBDDCA] whitespace-nowrap shrink-0"
              >
                {t.cart.discountApplyBtn}
              </button>
            </div>
            {promoMsg && (
              <p
                className={`text-[12px] ${
                  promoMsg.ok ? 'text-[#3A563B]' : 'text-[#8F4A4A]'
                }`}
              >
                {promoMsg.message}
              </p>
            )}
            <p className="text-[11px] text-[#5C6459]">
              {activeCodes ? `${t.cart.discountHint} (${activeCodes})` : t.cart.discountHint}
            </p>
          </form>

          <dl className="space-y-2.5 pt-4 border-t border-[#F0E6D8] text-[14px]">
            <div className="flex justify-between">
              <dt className="text-[#5C6459]">{t.cart.subtotal}</dt>
              <dd className="font-medium text-[#343B32] tabular-nums">
                {formatVND(cartTotals.subtotal, lang)}
              </dd>
            </div>

            {cartTotals.discountCode && (
              <div className="flex justify-between items-center text-[#3A563B]">
                <dt className="flex items-center gap-2">
                  <span>{t.cart.discountRow(cartTotals.discountCode.code)}</span>
                  <button
                    type="button"
                    onClick={() => {
                      removeDiscountCode();
                      setPromoMsg(null);
                    }}
                    className="text-[11px] underline text-[#8F4A4A]"
                  >
                    {t.cart.discountRemoveBtn}
                  </button>
                </dt>
                <dd className="font-semibold tabular-nums">
                  -{formatVND(cartTotals.discountAmount, lang)}
                </dd>
              </div>
            )}

            <div className="flex justify-between">
              <dt className="text-[#5C6459]">{t.cart.shippingEst}</dt>
              <dd className="font-medium text-[#343B32] tabular-nums">
                {cartTotals.standardShippingFee === 0
                  ? t.common.free
                  : formatVND(cartTotals.standardShippingFee, lang)}
              </dd>
            </div>

            <div className="flex justify-between pt-3 border-t border-[#E5DACB] text-[16px]">
              <dt className="font-bold text-[#343B32]">{t.cart.totalEst}</dt>
              <dd className="font-extrabold text-[#496B4A] tabular-nums">
                {formatVND(estimatedFinal, lang)}
              </dd>
            </div>
          </dl>

          <Link
            to="/checkout"
            className="sd-btn sd-btn-primary w-full py-3.5 px-6 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#3A563B]"
          >
            <span>{t.cart.checkoutBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <p className="text-[11px] text-[#5C6459] text-center">{t.cart.demoNote}</p>
        </aside>
      </div>
    </div>
  );
};
