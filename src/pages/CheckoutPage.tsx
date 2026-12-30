import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { EmptyCartIllustration, WoodenBearIllustration } from '../components/PlayfulDecor';
import { ProvinceSelect } from '../components/ProvinceSelect';
import { useLanguage } from '../context/LanguageContext';
import {
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  useStore,
} from '../context/StoreContext';
import { isValidProvince, normalizeLegacyProvince } from '../data/vietnamProvinces';
import { localizeProduct, localizeProvinceName } from '../i18n/contentEn';
import { formatVND } from '../lib/format';
import { Link, useRouter } from '../lib/router';
import { OrderCustomerInfo, PaymentMethod, ShippingMethod } from '../types';

export const CheckoutPage: React.FC = () => {
  const { currentCustomer, openAuthModal, cartTotals, placeOrder, trackEvent } = useStore();
  const { lang, t } = useLanguage();
  const { navigate } = useRouter();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [customer, setCustomer] = useState<OrderCustomerInfo>({
    fullName: currentCustomer?.fullName ?? '',
    phone: currentCustomer?.phone ?? '',
    email: currentCustomer?.email ?? '',
    address: currentCustomer?.address ?? '',
    ward: '',
    district: '',
    city: normalizeLegacyProvince(currentCustomer?.city),
    note: '',
  });
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [agreePolicy, setAgreePolicy] = useState(false);
  const [errorKey, setErrorKey] = useState<
    | null
    | 'fullName'
    | 'phone'
    | 'email'
    | 'address'
    | 'ward'
    | 'city'
    | 'policy'
  >(null);
  const [customError, setCustomError] = useState<string | null>(null);
  const [cityErrorActive, setCityErrorActive] = useState(false);

  const errorMsg = (() => {
    if (customError) return customError;
    if (!errorKey) return null;
    switch (errorKey) {
      case 'fullName':
        return t.validation.enterFullName;
      case 'phone':
        return t.validation.enterValidPhone;
      case 'email':
        return t.validation.enterValidEmail;
      case 'address':
        return t.validation.enterStreetAddress;
      case 'ward':
        return t.validation.enterWard;
      case 'city':
        return t.validation.selectValidProvince;
      case 'policy':
        return lang === 'vi'
          ? 'Vui lòng xác nhận bạn đã đọc chính sách và lưu ý thanh toán mô phỏng.'
          : 'Please confirm that you have reviewed the policies and simulated checkout notice.';
    }
  })();

  const cityError = cityErrorActive ? t.validation.selectValidProvince : null;

  useEffect(() => {
    if (currentCustomer) {
      setCustomer((prev) => ({
        ...prev,
        fullName: prev.fullName || currentCustomer.fullName,
        phone: prev.phone || currentCustomer.phone,
        email: prev.email || currentCustomer.email,
        address: prev.address || currentCustomer.address || '',
        city: prev.city || normalizeLegacyProvince(currentCustomer.city),
      }));
    }
  }, [currentCustomer]);

  useEffect(() => {
    trackEvent('checkout_start', 'Bắt đầu thanh toán', '/checkout');
  }, [trackEvent]);

  // Require authenticated customer before viewing checkout or creating orders
  if (!currentCustomer) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-[#E5DACB] rounded-2xl p-8 sm:p-10 space-y-5 sd-card-static">
          <WoodenBearIllustration className="w-20 h-20 mx-auto animate-sd-float" />
          <h1
            className="text-[26px] font-extrabold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.checkout.loginRequiredTitle}
          </h1>
          <p className="text-[15px] text-[#5C6459] leading-relaxed">
            {t.checkout.loginRequiredDesc}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => openAuthModal('login', { type: 'checkout' })}
              className="px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
            >
              {t.checkout.loginBtn}
            </button>
            <button
              type="button"
              onClick={() => openAuthModal('register', { type: 'checkout' })}
              className="px-6 py-3 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold hover:bg-[#E8EDE4]"
            >
              {t.checkout.registerBtn}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartTotals.items.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <EmptyCartIllustration className="w-44 h-36 mx-auto mb-3" />
        <h1
          className="text-[26px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.checkout.emptyTitle}
        </h1>
        <p className="mt-2 text-[15px] text-[#5C6459]">{t.checkout.emptyDesc}</p>
        <Link
          to="/shop"
          className="inline-flex mt-6 px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold"
        >
          {t.checkout.backToShop}
        </Link>
      </div>
    );
  }

  const shippingFee =
    shippingMethod === 'express'
      ? EXPRESS_SHIPPING_FEE
      : cartTotals.totalBeforeShipping >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const finalTotal = cartTotals.totalBeforeShipping + shippingFee;

  const validateStep = (targetStep: number): boolean => {
    setErrorKey(null);
    setCustomError(null);
    setCityErrorActive(false);
    if (targetStep === 1) {
      if (!customer.fullName.trim()) {
        setErrorKey('fullName');
        return false;
      }
      if (!/^[0-9+\s]{8,13}$/.test(customer.phone.trim())) {
        setErrorKey('phone');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
        setErrorKey('email');
        return false;
      }
    }
    if (targetStep === 2) {
      if (!customer.address.trim()) {
        setErrorKey('address');
        return false;
      }
      if (!customer.ward.trim()) {
        setErrorKey('ward');
        return false;
      }
      if (!customer.city || !isValidProvince(customer.city)) {
        setCityErrorActive(true);
        setErrorKey('city');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(5, s + 1) as 1 | 2 | 3 | 4 | 5);
  };

  const handlePlaceOrder = () => {
    if (!agreePolicy) {
      setErrorKey('policy');
      return;
    }
    setErrorKey(null);
    setCustomError(null);
    const result = placeOrder({ customer, shippingMethod, paymentMethod });
    if (!result.ok || !result.order) {
      setCustomError(result.message ?? t.validation.invalidOrderError);
      return;
    }
    navigate(`/order-confirmation?order=${encodeURIComponent(result.order.orderNumber)}`);
  };

  const steps =
    lang === 'vi'
      ? ['Thông tin khách hàng', 'Địa chỉ giao hàng', 'Vận chuyển', 'Thanh toán', 'Xác nhận đơn']
      : ['Recipient info', 'Shipping address', 'Shipping', 'Payment', 'Review & confirm'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-[13px] text-[#5C6459] mb-2">
          <Link to="/cart" className="hover:text-[#496B4A]">
            {t.common.cart}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-[#343B32]">{t.checkout.title}</span>
        </div>
        <h1
          className="text-[28px] sm:text-[34px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.checkout.title}
        </h1>
      </div>

      {/* Discreet simulated checkout disclosure */}
      <div className="bg-[#F6EBDD] border border-[#E2CCA9] rounded-xl p-3.5 mb-8 flex items-start gap-3 text-[13px] text-[#5A4227]">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#A67B4F]" />
        <p className="leading-relaxed">{t.checkout.demoDisclosure}</p>
      </div>

      {/* Stepper */}
      <div className="grid grid-cols-5 gap-2 mb-8">
        {steps.map((label, idx) => {
          const num = idx + 1;
          const active = step >= num;
          return (
            <button
              key={num}
              type="button"
              onClick={() => num < step && setStep(num as typeof step)}
              disabled={num > step}
              className="text-left"
            >
              <div
                className={`h-1.5 rounded-full transition-colors ${
                  active ? 'bg-[#496B4A]' : 'bg-[#DFD5C7]'
                }`}
              />
              <span
                className={`hidden md:block mt-2 text-[12px] ${
                  step === num
                    ? 'font-bold text-[#496B4A]'
                    : active
                    ? 'font-medium text-[#343B32]'
                    : 'text-[#8B877F]'
                }`}
              >
                {num}. {label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div
          key={step}
          className="lg:col-span-8 bg-white border border-[#E5DACB] rounded-2xl p-6 sm:p-8 space-y-6 sd-card-static sd-step-enter"
        >
          {/* Step 1 */}
          {step === 1 && (
            <div className="space-y-4">
              <h2
                className="text-[20px] font-bold text-[#343B32]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {lang === 'vi' ? 'Bước 1:' : 'Step 1:'} {t.checkout.shippingInfoTitle} (
                {currentCustomer.email})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[13px] font-medium text-[#343B32] mb-1.5">
                    {t.checkout.fullName} *
                  </label>
                  <input
                    type="text"
                    value={customer.fullName}
                    onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                    placeholder={t.checkout.fullNamePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#343B32] mb-1.5">
                    {t.checkout.phone} *
                  </label>
                  <input
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder={t.checkout.phonePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#343B32] mb-1.5">
                    {t.checkout.email} *
                  </label>
                  <input
                    type="email"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder={t.checkout.emailPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <div className="space-y-4">
              <h2
                className="text-[20px] font-bold text-[#343B32]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {lang === 'vi' ? 'Bước 2: Địa chỉ giao hàng' : 'Step 2: Shipping address'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[13px] font-medium text-[#343B32] mb-1.5">
                    {t.checkout.address} *
                  </label>
                  <input
                    type="text"
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder={t.checkout.addressPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#343B32] mb-1.5">
                    {t.checkout.ward} *
                  </label>
                  <input
                    type="text"
                    value={customer.ward}
                    onChange={(e) => setCustomer({ ...customer, ward: e.target.value })}
                    placeholder={t.checkout.wardPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#343B32] mb-1.5">
                    {t.checkout.district} ({t.common.optional})
                  </label>
                  <input
                    type="text"
                    value={customer.district}
                    onChange={(e) => setCustomer({ ...customer, district: e.target.value })}
                    placeholder={t.checkout.districtPlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
                  />
                </div>
                <div className="sm:col-span-2">
                  <ProvinceSelect
                    id="checkout-province"
                    label={t.checkout.city}
                    required
                    value={customer.city}
                    onChange={(val) => {
                      setCustomer({ ...customer, city: val });
                      setCityErrorActive(false);
                      if (errorKey === 'city') setErrorKey(null);
                    }}
                    error={cityError}
                    placeholder={t.province.placeholder}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[13px] font-medium text-[#343B32] mb-1.5">
                    {t.checkout.note} ({t.common.optional})
                  </label>
                  <textarea
                    rows={2}
                    value={customer.note}
                    onChange={(e) => setCustomer({ ...customer, note: e.target.value })}
                    placeholder={t.checkout.notePlaceholder}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] outline-none focus:border-[#496B4A]"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <div className="space-y-4">
              <h2
                className="text-[20px] font-bold text-[#343B32]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {lang === 'vi' ? 'Bước 3:' : 'Step 3:'} {t.checkout.shippingMethodTitle}
              </h2>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setShippingMethod('standard')}
                  className={`w-full text-left p-4 rounded-xl border-2 flex items-center justify-between gap-4 transition-colors ${
                    shippingMethod === 'standard'
                      ? 'bg-[#E8EDE4] border-[#496B4A]'
                      : 'bg-white border-[#E5DACB] hover:border-[#A8B99B]'
                  }`}
                >
                  <div>
                    <p className="text-[15px] font-bold text-[#343B32]">
                      {t.checkout.standardShipping}
                    </p>
                    <p className="text-[13px] text-[#5C6459] mt-0.5">
                      {t.checkout.standardShippingDesc}
                    </p>
                  </div>
                  <span className="font-bold text-[#496B4A] tabular-nums shrink-0">
                    {cartTotals.totalBeforeShipping >= FREE_SHIPPING_THRESHOLD
                      ? t.common.free
                      : formatVND(STANDARD_SHIPPING_FEE, lang)}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShippingMethod('express')}
                  className={`w-full text-left p-4 rounded-xl border-2 flex items-center justify-between gap-4 transition-colors ${
                    shippingMethod === 'express'
                      ? 'bg-[#E8EDE4] border-[#496B4A]'
                      : 'bg-white border-[#E5DACB] hover:border-[#A8B99B]'
                  }`}
                >
                  <div>
                    <p className="text-[15px] font-bold text-[#343B32]">
                      {t.checkout.expressShipping}
                    </p>
                    <p className="text-[13px] text-[#5C6459] mt-0.5">
                      {t.checkout.expressShippingDesc}
                    </p>
                  </div>
                  <span className="font-bold text-[#496B4A] tabular-nums shrink-0">
                    {formatVND(EXPRESS_SHIPPING_FEE, lang)}
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <div className="space-y-4">
              <h2
                className="text-[20px] font-bold text-[#343B32]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {lang === 'vi' ? 'Bước 4:' : 'Step 4:'} {t.checkout.paymentMethodTitle}
              </h2>
              <div className="space-y-3">
                {[
                  {
                    id: 'cod' as PaymentMethod,
                    title: t.checkout.paymentCod,
                    desc: t.checkout.paymentCodDesc,
                  },
                  {
                    id: 'bank-transfer-demo' as PaymentMethod,
                    title: t.checkout.paymentBank,
                    desc: t.checkout.paymentBankDesc,
                  },
                  {
                    id: 'sandbox-demo' as PaymentMethod,
                    title: t.checkout.paymentOnline,
                    desc: t.checkout.paymentOnlineDesc,
                  },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-colors ${
                      paymentMethod === opt.id
                        ? 'bg-[#E8EDE4] border-[#496B4A]'
                        : 'bg-white border-[#E5DACB] hover:border-[#A8B99B]'
                    }`}
                  >
                    <p className="text-[15px] font-bold text-[#343B32]">{opt.title}</p>
                    <p className="text-[13px] text-[#5C6459] mt-0.5">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 5: Review */}
          {step === 5 && (
            <div className="space-y-5">
              <h2
                className="text-[20px] font-bold text-[#343B32]"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {lang === 'vi'
                  ? 'Bước 5: Kiểm tra & xác nhận đơn hàng'
                  : 'Step 5: Review & confirm your order'}
              </h2>

              <div className="bg-[#FAF5EE] border border-[#E5DACB] rounded-xl p-4 text-[14px] space-y-1.5">
                <p>
                  <span className="font-semibold">
                    {lang === 'vi' ? 'Người nhận:' : 'Recipient:'}
                  </span>{' '}
                  {customer.fullName} · {customer.phone}
                </p>
                <p>
                  <span className="font-semibold">{t.checkout.email}:</span> {customer.email}
                </p>
                <p>
                  <span className="font-semibold">{t.checkout.reviewAddressTitle}:</span>{' '}
                  {[
                    customer.address,
                    customer.ward,
                    customer.district,
                    localizeProvinceName(customer.city, lang),
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </p>
                <p>
                  <span className="font-semibold">
                    {lang === 'vi' ? 'Vận chuyển:' : 'Shipping:'}
                  </span>{' '}
                  {shippingMethod === 'express'
                    ? t.checkout.expressShipping
                    : t.checkout.standardShipping}
                </p>
                <p>
                  <span className="font-semibold">
                    {lang === 'vi' ? 'Thanh toán:' : 'Payment:'}
                  </span>{' '}
                  {paymentMethod === 'cod'
                    ? t.checkout.paymentCod
                    : paymentMethod === 'bank-transfer-demo'
                    ? t.checkout.paymentBank
                    : t.checkout.paymentOnline}
                </p>
              </div>

              <label className="flex items-start gap-2.5 text-[13px] text-[#343B32] cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreePolicy}
                  onChange={(e) => {
                    setAgreePolicy(e.target.checked);
                    if (e.target.checked && errorKey === 'policy') setErrorKey(null);
                  }}
                  className="w-4 h-4 mt-0.5 accent-[#496B4A]"
                />
                {lang === 'vi' ? (
                  <span>
                    Tôi đã kiểm tra thông tin đơn hàng, hiểu đây là giao dịch mô phỏng và đồng ý với{' '}
                    <Link to="/privacy" className="underline text-[#496B4A]">
                      Chính sách bảo mật
                    </Link>
                    ,{' '}
                    <Link to="/returns" className="underline text-[#496B4A]">
                      Đổi trả
                    </Link>{' '}
                    và{' '}
                    <Link to="/shipping" className="underline text-[#496B4A]">
                      Vận chuyển
                    </Link>
                    .
                  </span>
                ) : (
                  <span>
                    I have reviewed my order details, understand this is a simulated transaction,
                    and agree to the{' '}
                    <Link to="/privacy" className="underline text-[#496B4A]">
                      Privacy Policy
                    </Link>
                    ,{' '}
                    <Link to="/returns" className="underline text-[#496B4A]">
                      Returns
                    </Link>
                    , and{' '}
                    <Link to="/shipping" className="underline text-[#496B4A]">
                      Shipping
                    </Link>{' '}
                    policies.
                  </span>
                )}
              </label>
            </div>
          )}

          {errorMsg && (
            <p className="text-[13px] font-medium text-[#8F4A4A] bg-[#F5E4E4] px-4 py-2.5 rounded-lg">
              {errorMsg}
            </p>
          )}

          {/* Controls */}
          <div className="pt-5 border-t border-[#F0E6D8] flex items-center justify-between gap-4">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => {
                setErrorKey(null);
                setCustomError(null);
                setStep((s) => Math.max(1, s - 1) as typeof step);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-[#D8CCB9] text-[14px] font-medium text-[#343B32] disabled:opacity-40"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.checkout.backBtn}</span>
            </button>

            {step < 5 ? (
              <button
                type="button"
                onClick={handleNext}
                className="sd-btn sd-btn-primary inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
              >
                <span>{t.checkout.nextBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePlaceOrder}
                className="sd-btn sd-btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{t.checkout.placeOrderBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <aside className="lg:col-span-4 bg-white border border-[#E5DACB] rounded-2xl p-6 space-y-4 lg:sticky lg:top-24 sd-card-static">
          <h2
            className="text-[18px] font-extrabold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {t.checkout.summaryTitle} ({cartTotals.itemCount})
          </h2>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {cartTotals.items.map((row) => {
              const locProduct = localizeProduct(row.product, lang);
              return (
                <div
                  key={`${row.item.productId}-${row.item.variantId ?? 'base'}`}
                  className="flex justify-between gap-3 text-[13px]"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-[#343B32] line-clamp-2">{locProduct.name}</p>
                    <p className="text-[#5C6459] tabular-nums">
                      {row.item.quantity} × {formatVND(row.unitPrice, lang)}
                    </p>
                  </div>
                  <span className="font-semibold text-[#343B32] tabular-nums shrink-0">
                    {formatVND(row.lineTotal, lang)}
                  </span>
                </div>
              );
            })}
          </div>

          <dl className="pt-4 border-t border-[#F0E6D8] space-y-2 text-[14px]">
            <div className="flex justify-between">
              <dt className="text-[#5C6459]">{t.checkout.subtotal}</dt>
              <dd className="tabular-nums font-medium">{formatVND(cartTotals.subtotal, lang)}</dd>
            </div>
            {cartTotals.discountAmount > 0 && cartTotals.discountCode && (
              <div className="flex justify-between text-[#3A563B]">
                <dt>{t.checkout.discountRow(cartTotals.discountCode.code)}</dt>
                <dd className="tabular-nums font-semibold">
                  -{formatVND(cartTotals.discountAmount, lang)}
                </dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-[#5C6459]">{t.checkout.shippingFee}</dt>
              <dd className="tabular-nums font-medium">
                {shippingFee === 0 ? t.common.free : formatVND(shippingFee, lang)}
              </dd>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#E5DACB] text-[16px]">
              <dt className="font-bold text-[#343B32]">{t.checkout.total}</dt>
              <dd className="font-extrabold text-[#496B4A] tabular-nums">
                {formatVND(finalTotal, lang)}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
};
