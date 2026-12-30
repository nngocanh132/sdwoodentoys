import React, { useEffect, useState } from 'react';
import { X, Lock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { isValidProvince } from '../data/vietnamProvinces';
import { WoodenBearIllustration, WoodenRainbowIllustration } from './PlayfulDecor';
import { ProvinceSelect } from './ProvinceSelect';

export const AuthModal: React.FC = () => {
  const { lang, t } = useLanguage();
  const {
    authModalOpen,
    authModalMode,
    pendingAction,
    closeAuthModal,
    loginCustomer,
    registerCustomer,
  } = useStore();

  const [mode, setMode] = useState<'login' | 'register'>(authModalMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [cityError, setCityError] = useState<string | null>(null);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Keep modal mounted briefly for smooth close animation
  const [rendered, setRendered] = useState(authModalOpen);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (authModalOpen) {
      setRendered(true);
      setClosing(false);
      setMode(authModalMode);
      setErrorMsg(null);
      setCityError(null);
      setPassword('');
      setConfirmPassword('');
    } else if (rendered) {
      setClosing(true);
      const timer = window.setTimeout(() => {
        setRendered(false);
        setClosing(false);
      }, 180);
      return () => window.clearTimeout(timer);
    }
  }, [authModalOpen, authModalMode, rendered]);

  useEffect(() => {
    if (!authModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAuthModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [authModalOpen, closeAuthModal]);

  if (!rendered) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setCityError(null);
    setSubmitting(true);
    try {
      if (mode === 'login') {
        const res = await loginCustomer(email, password);
        if (!res.ok) setErrorMsg(res.message);
      } else {
        if (!city || !isValidProvince(city)) {
          setCityError(t.validation.selectValidProvince);
          setErrorMsg(t.validation.selectValidProvince);
          return;
        }
        if (password !== confirmPassword) {
          setErrorMsg(
            lang === 'en' ? 'Confirmation password does not match.' : 'Mật khẩu xác nhận không khớp.'
          );
          return;
        }
        const res = await registerCustomer({
          fullName,
          email,
          phone,
          password,
          city,
        });
        if (!res.ok) setErrorMsg(res.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#343B32]/45 backdrop-blur-[2px] transition-opacity duration-200 ${
        closing ? 'opacity-0' : 'sd-modal-backdrop opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAuthModal();
      }}
    >
      <div
        className={`relative w-full max-w-md bg-[#FAF5EE] border border-[#E5DACB] rounded-2xl max-h-[92vh] overflow-y-auto transition-all duration-200 ${
          closing ? 'opacity-0 scale-95 translate-y-2' : 'sd-modal-panel'
        }`}
        style={{ boxShadow: 'var(--sd-shadow-elevated)' }}
      >
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label={t.common.close}
          className="sd-btn absolute right-3.5 top-3.5 w-9 h-9 rounded-full inline-flex items-center justify-center text-[#5C6459] hover:bg-[#E8EDE4] hover:text-[#343B32] z-10"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Warm playful wooden-toy header */}
        <div className="bg-[#F5EBDD] border-b border-[#E5DACB] px-6 pt-6 pb-5 text-center rounded-t-2xl">
          <div className="flex items-end justify-center gap-2 mb-2">
            <WoodenRainbowIllustration className="w-16 h-10 opacity-90" />
            <WoodenBearIllustration className="w-14 h-14 hover-sd-wiggle" />
          </div>
          <h2
            id="auth-modal-title"
            className="text-[22px] font-extrabold text-[#343B32]"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {mode === 'login' ? t.authModal.loginTitle : t.authModal.registerTitle}
          </h2>
          <p className="mt-1 text-[13px] text-[#5C6459] max-w-xs mx-auto">
            {pendingAction?.productName
              ? `${t.authModal.pendingActionPrefix} "${pendingAction.productName}".`
              : pendingAction?.type === 'checkout'
              ? `${t.authModal.pendingActionPrefix} ${t.authModal.pendingCheckout}.`
              : mode === 'login'
              ? t.authModal.loginSubtitle
              : t.authModal.registerSubtitle}
          </p>
        </div>

        <div className="p-6 space-y-5 bg-white rounded-b-2xl">
          {/* Segmented mode switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#F5EBDD] rounded-xl">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
                setCityError(null);
              }}
              className={`py-2 rounded-lg text-[13px] font-semibold transition-all duration-150 ${
                mode === 'login'
                  ? 'bg-white text-[#496B4A] sd-shadow-sm'
                  : 'text-[#5C6459] hover:text-[#343B32]'
              }`}
            >
              {t.common.login}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
                setCityError(null);
              }}
              className={`py-2 rounded-lg text-[13px] font-semibold transition-all duration-150 ${
                mode === 'register'
                  ? 'bg-white text-[#496B4A] sd-shadow-sm'
                  : 'text-[#5C6459] hover:text-[#343B32]'
              }`}
            >
              {t.common.register}
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-[14px]">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-[13px] font-medium text-[#343B32] mb-1">
                    {t.authModal.fullNameLabel} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.authModal.fullNamePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-[#343B32] mb-1">
                    {t.authModal.phoneLabel} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.authModal.phonePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
                  />
                </div>
                <ProvinceSelect
                  id="auth-register-province"
                  label={t.authModal.cityLabel}
                  required
                  value={city}
                  onChange={(val) => {
                    setCity(val);
                    setCityError(null);
                  }}
                  error={cityError}
                  placeholder={t.province.placeholder}
                />
              </>
            )}

            <div>
              <label className="block text-[13px] font-medium text-[#343B32] mb-1">
                {t.authModal.emailLabel} *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.authModal.emailPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
              />
            </div>

            <div>
              <label className="block text-[13px] font-medium text-[#343B32] mb-1">
                {t.authModal.passwordLabel} *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.authModal.passwordMinPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
              />
            </div>

            {mode === 'register' && (
              <div>
                <label className="block text-[13px] font-medium text-[#343B32] mb-1">
                  {lang === 'en' ? 'Confirm password' : 'Nhập lại mật khẩu'} *
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={lang === 'en' ? 'Re-enter password' : 'Xác nhận mật khẩu'}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8CCB9] outline-none focus:border-[#496B4A] focus:ring-2 focus:ring-[#E8EDE4] transition-all"
                />
              </div>
            )}

            {errorMsg && (
              <p className="text-[12px] font-medium text-[#8F4A4A] bg-[#F5E4E4] px-3 py-2 rounded-lg">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="sd-btn sd-btn-primary w-full py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B] disabled:opacity-60"
            >
              {submitting
                ? t.authModal.processing
                : mode === 'login'
                ? t.authModal.loginBtn
                : t.authModal.registerBtn}
            </button>
          </form>

          <p className="flex items-start gap-2 text-[11px] text-[#5C6459] leading-relaxed pt-2 border-t border-[#F0E6D8]">
            <Lock className="w-3.5 h-3.5 text-[#496B4A] shrink-0 mt-0.5" />
            <span>{t.authModal.cartPreservedNote}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
