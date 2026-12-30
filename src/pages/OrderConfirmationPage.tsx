import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { OrderCelebrationIllustration } from '../components/PlayfulDecor';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { localizeProvinceName, PRODUCT_EN } from '../i18n/contentEn';
import {
  formatDateTimeVN,
  formatVND,
  getOrderStatusLabel,
  getPaymentMethodLabel,
  ORDER_STATUS_META,
} from '../lib/format';
import { Link, useRouter } from '../lib/router';

export const OrderConfirmationPage: React.FC = () => {
  const { currentCustomer, getCustomerOrders } = useStore();
  const { lang, t } = useLanguage();
  const { query } = useRouter();
  const orderNumber = query.get('order');
  const myOrders = getCustomerOrders();
  const order = orderNumber
    ? myOrders.find((o) => o.orderNumber === orderNumber)
    : myOrders[0];

  if (!currentCustomer || !order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-3">
        <h1
          className="text-[26px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {currentCustomer ? t.confirmation.notFoundAuth : t.confirmation.notFoundGuest}
        </h1>
        <Link
          to={currentCustomer ? '/shop' : '/account'}
          className="inline-flex mt-4 px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold"
        >
          {currentCustomer ? t.confirmation.backToShop : t.confirmation.goToLogin}
        </Link>
      </div>
    );
  }

  const statusMeta = ORDER_STATUS_META[order.status] ?? {
    label: order.status,
    labelEn: order.status,
    colorClass: 'bg-[#F5EBDD] text-[#343B32]',
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="bg-white border border-[#E5DACB] rounded-2xl p-6 sm:p-10 space-y-6">
        <div className="text-center pb-6 border-b border-[#F0E6D8]">
          <OrderCelebrationIllustration className="w-52 h-36 mx-auto mb-3 animate-sd-enter" />
          <p className="text-[13px] font-semibold text-[#496B4A]">
            {t.confirmation.thankYou(currentCustomer.fullName)}
          </p>
          <h1
            className="mt-1 text-[26px] sm:text-[32px] font-extrabold text-[#343B32] tabular-nums"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.confirmation.orderNumber(order.orderNumber)}
          </h1>
          <p className="mt-2 text-[13px] text-[#5C6459]">
            {t.confirmation.createdAt} {formatDateTimeVN(order.createdAt, lang)} ·{' '}
            {t.confirmation.status}{' '}
            <strong className="text-[#343B32]">{getOrderStatusLabel(order.status, lang)}</strong>
          </p>
          <span
            className={`inline-block mt-2 px-2.5 py-0.5 rounded text-[12px] font-medium ${statusMeta.colorClass}`}
          >
            {getOrderStatusLabel(order.status, lang)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
          <div className="bg-[#FAF5EE] rounded-xl p-4 space-y-1">
            <p className="text-[12px] font-semibold text-[#5C6459]">
              {t.confirmation.shippingInfoTitle}
            </p>
            <p className="font-bold text-[#343B32]">{order.customer.fullName}</p>
            <p className="text-[#4C5449]">{order.customer.phone}</p>
            <p className="text-[#4C5449]">{order.customer.email}</p>
            <p className="text-[#4C5449]">
              {[
                order.customer.address,
                order.customer.ward,
                order.customer.district,
                localizeProvinceName(order.customer.city, lang),
              ]
                .filter(Boolean)
                .join(', ')}
            </p>
          </div>
          <div className="bg-[#FAF5EE] rounded-xl p-4 space-y-1">
            <p className="text-[12px] font-semibold text-[#5C6459]">
              {t.confirmation.paymentMethodTitle}
            </p>
            <p className="font-semibold text-[#343B32]">
              {getPaymentMethodLabel(order.paymentMethod, lang)}
            </p>
            <p className="text-[13px] text-[#5C6459] pt-2">{t.confirmation.trackHint}</p>
          </div>
        </div>

        <div className="border border-[#E5DACB] rounded-xl overflow-hidden">
          <div className="bg-[#F5EBDD] px-4 py-2.5 text-[13px] font-semibold text-[#343B32]">
            {t.confirmation.itemsTitle}
          </div>
          <div className="divide-y divide-[#F0E6D8]">
            {order.items.map((item) => {
              const displayName =
                lang === 'en' ? PRODUCT_EN[item.productId]?.name ?? item.name : item.name;
              return (
                <div
                  key={`${item.productId}-${item.variantLabel ?? 'base'}`}
                  className="px-4 py-3 flex items-center justify-between gap-4 text-[14px]"
                >
                  <div>
                    <p className="font-semibold text-[#343B32]">{displayName}</p>
                    <p className="text-[12px] text-[#5C6459] tabular-nums">
                      {item.sku}
                      {item.variantLabel ? ` · ${item.variantLabel}` : ''} · {item.quantity} ×{' '}
                      {formatVND(item.unitPrice, lang)}
                    </p>
                  </div>
                  <span className="font-semibold tabular-nums">
                    {formatVND(item.lineTotal, lang)}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="px-4 py-3 bg-[#FAF5EE] border-t border-[#E5DACB] space-y-1.5 text-[14px]">
            <div className="flex justify-between">
              <span className="text-[#5C6459]">{t.confirmation.subtotal}</span>
              <span className="tabular-nums">{formatVND(order.subtotal, lang)}</span>
            </div>
            {order.discountAmount > 0 && (
              <div className="flex justify-between text-[#3A563B]">
                <span>{t.confirmation.discountRow(order.discountCode ?? '')}</span>
                <span className="tabular-nums">-{formatVND(order.discountAmount, lang)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#5C6459]">{t.confirmation.shippingFee}</span>
              <span className="tabular-nums">
                {order.shippingFee === 0 ? t.common.free : formatVND(order.shippingFee, lang)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#E5DACB] text-[16px] font-extrabold text-[#496B4A]">
              <span>{t.confirmation.total}</span>
              <span className="tabular-nums">{formatVND(order.total, lang)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 text-[12px] text-[#5C6459] bg-[#F5EBDD] p-3.5 rounded-xl">
          <ShieldCheck className="w-4 h-4 text-[#496B4A] shrink-0 mt-0.5" />
          <span>{t.confirmation.demoNote}</span>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            to="/shop"
            className="px-5 py-2.5 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
          >
            {t.confirmation.continueShopping}
          </Link>
          <Link
            to="/account/orders"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold hover:bg-[#E8EDE4]"
          >
            <span>{t.confirmation.viewOrderHistory}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
