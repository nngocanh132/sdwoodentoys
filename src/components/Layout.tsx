import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useStore } from '../context/StoreContext';
import { Link, useRouter } from '../lib/router';
import { BrandLogo } from './BrandLogo';
import { AuthModal } from './AuthModal';
import { LanguageSwitcher } from './LanguageSwitcher';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { lang, isSwitching, t } = useLanguage();
  const { currentCustomer, cartTotals, toasts, dismissToast, subscribeNewsletter } = useStore();
  const { pathname, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [footerEmail, setFooterEmail] = useState('');
  const [footerStatus, setFooterStatus] = useState<{ ok: boolean; message: string } | null>(
    null
  );
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [cartBouncing, setCartBouncing] = useState(false);
  const prevCartCountRef = useRef(cartTotals.itemCount);

  useEffect(() => {
    if (prevCartCountRef.current !== cartTotals.itemCount) {
      prevCartCountRef.current = cartTotals.itemCount;
      setCartBouncing(true);
      const timer = window.setTimeout(() => setCartBouncing(false), 360);
      return () => window.clearTimeout(timer);
    }
  }, [cartTotals.itemCount]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
  };

  const handleFooterNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const result = subscribeNewsletter(footerEmail, 'footer');
    setFooterStatus(result);
    if (result.ok) setFooterEmail('');
  };

  const navLinkClass = (active: boolean) =>
    `sd-nav-link text-[14px] font-medium whitespace-nowrap shrink-0 ${
      active
        ? 'text-[#496B4A] sd-nav-link-active'
        : 'text-[#343B32] hover:text-[#496B4A]'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF5EE] text-[#343B32]">
      {/* Header flush at top (Clean 3-zone top bar) */}
      <header className="sticky top-0 z-40 bg-[#FAF5EE]/95 backdrop-blur-sm border-b border-[#E5DACB] sd-shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-6">
          {/* Zone 1: Brand wordmark */}
          <Link to="/" className="shrink-0" aria-label={t.nav.homeAria}>
            <BrandLogo variant="dark" />
          </Link>

          {/* Zone 2: Concise single-line nav links */}
          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label={lang === 'en' ? 'Primary navigation' : 'Điều hướng chính'}
          >
            <Link to="/" className={navLinkClass(pathname === '/')}>
              {t.common.home}
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setShopMenuOpen(true)}
              onMouseLeave={() => setShopMenuOpen(false)}
            >
              <Link
                to="/shop"
                className={`${navLinkClass(pathname.startsWith('/shop'))} inline-flex items-center gap-1`}
              >
                <span>{t.common.shop}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    shopMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>
              {shopMenuOpen && (
                <div className="absolute left-0 top-full pt-2 w-60 z-50">
                  <div
                    className="sd-dropdown-enter bg-white border border-[#E5DACB] rounded-xl py-2"
                    style={{ boxShadow: 'var(--sd-shadow-elevated)' }}
                  >
                    <Link
                      to="/shop"
                      onClick={() => setShopMenuOpen(false)}
                      className="block px-4 py-2 text-[14px] text-[#343B32] hover:bg-[#F5EBDD] hover:text-[#496B4A] transition-colors"
                    >
                      {t.footer.allProducts}
                    </Link>
                    <Link
                      to="/shop/age"
                      onClick={() => setShopMenuOpen(false)}
                      className="block px-4 py-2 text-[14px] text-[#343B32] hover:bg-[#F5EBDD] hover:text-[#496B4A] transition-colors"
                    >
                      {lang === 'en' ? 'Shop by age' : 'Theo độ tuổi'}
                    </Link>
                    <Link
                      to="/shop/categories"
                      onClick={() => setShopMenuOpen(false)}
                      className="block px-4 py-2 text-[14px] text-[#343B32] hover:bg-[#F5EBDD] hover:text-[#496B4A] transition-colors"
                    >
                      {lang === 'en' ? 'By learning goal' : 'Theo mục tiêu học tập'}
                    </Link>
                    <Link
                      to="/campaign/mg026"
                      onClick={() => setShopMenuOpen(false)}
                      className="block px-4 py-2 text-[14px] font-medium text-[#496B4A] hover:bg-[#F5EBDD] transition-colors"
                    >
                      {t.footer.featuredMg026}
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/toy-finder" className={navLinkClass(pathname === '/toy-finder')}>
              {t.common.toyFinder}
            </Link>
            <Link to="/blog" className={navLinkClass(pathname.startsWith('/blog'))}>
              {t.common.blog}
            </Link>
            <Link to="/about" className={navLinkClass(pathname === '/about')}>
              {t.common.about}
            </Link>
          </nav>

          {/* Zone 3: Language Switcher, Search, Account, Cart */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
            <div className="sm:hidden">
              <LanguageSwitcher compact />
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={t.nav.searchAria}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg inline-flex items-center justify-center text-[#343B32] hover:bg-[#F5EBDD] transition-colors"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>

            <Link
              to="/account"
              aria-label={
                currentCustomer
                  ? `${t.nav.accountAria} ${currentCustomer.fullName}`
                  : t.nav.accountAria
              }
              title={currentCustomer ? currentCustomer.fullName : t.nav.greetingGuest}
              className={`h-9 sm:h-10 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors ${
                currentCustomer
                  ? 'px-2 sm:px-2.5 bg-[#E8EDE4] text-[#496B4A] hover:bg-[#DCE4D5]'
                  : 'w-9 sm:w-10 text-[#343B32] hover:bg-[#F5EBDD]'
              }`}
            >
              <User className="w-[18px] h-[18px]" />
              {currentCustomer && (
                <span className="hidden sm:inline text-[12px] font-semibold max-w-[90px] truncate">
                  {currentCustomer.fullName.split(' ').slice(-1)[0]}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`${t.nav.cartAriaPrefix} (${cartTotals.itemCount})`}
              className={`relative h-9 sm:h-10 px-2 sm:px-2.5 rounded-lg inline-flex items-center gap-1.5 text-[#343B32] hover:bg-[#F5EBDD] transition-colors ${
                cartBouncing ? 'sd-cart-bounce' : ''
              }`}
            >
              <ShoppingBag className="w-[18px] h-[18px]" />
              {cartTotals.itemCount > 0 && (
                <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#496B4A] text-white text-[11px] font-semibold inline-flex items-center justify-center tabular-nums">
                  {cartTotals.itemCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t.nav.closeMenuAria : t.nav.openMenuAria}
              className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-lg inline-flex items-center justify-center text-[#343B32] hover:bg-[#F5EBDD] transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Inline search bar dropdown */}
        {searchOpen && (
          <div className="sd-dropdown-enter border-t border-[#E5DACB] bg-white">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3"
            >
              <Search className="w-4 h-4 text-[#5C6459] shrink-0" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                className="flex-1 text-[14px] text-[#343B32] placeholder:text-[#8B8F85] bg-transparent outline-none py-1.5"
              />
              <button
                type="submit"
                className="sd-btn sd-btn-primary px-4 py-2 rounded-lg bg-[#496B4A] text-white text-[13px] font-medium hover:bg-[#3A563B] whitespace-nowrap shrink-0"
              >
                {t.common.search}
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label={t.common.close}
                className="p-1.5 text-[#5C6459] hover:text-[#343B32] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Mobile navigation drawer (smooth open/close) */}
        <div
          className={`lg:hidden sd-mobile-drawer ${
            mobileOpen ? 'sd-mobile-drawer-open border-t border-[#E5DACB]' : ''
          } bg-white`}
          aria-hidden={!mobileOpen}
        >
          <div>
            <nav className="px-4 py-4 space-y-1">
              {[
                { label: t.common.home, to: '/' },
                { label: t.footer.allProducts, to: '/shop' },
                { label: lang === 'en' ? 'Shop by age' : 'Theo độ tuổi', to: '/shop/age' },
                {
                  label: lang === 'en' ? 'By learning goal' : 'Theo mục tiêu học tập',
                  to: '/shop/categories',
                },
                { label: t.common.toyFinder, to: '/toy-finder' },
                { label: t.footer.featuredMg026, to: '/campaign/mg026' },
                { label: t.common.blog, to: '/blog' },
                { label: t.common.about, to: '/about' },
                { label: t.common.contact, to: '/contact' },
                { label: lang === 'en' ? 'FAQ' : 'Câu hỏi thường gặp', to: '/faq' },
                {
                  label: lang === 'en' ? 'Account & orders' : 'Tài khoản & đơn hàng',
                  to: '/account',
                },
                { label: lang === 'en' ? 'Store admin' : 'Quản trị cửa hàng', to: '/admin' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-[15px] font-medium transition-colors ${
                    pathname === item.to
                      ? 'bg-[#F5EBDD] text-[#496B4A]'
                      : 'text-[#343B32] hover:bg-[#FAF5EE]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        className={`flex-1 animate-sd-enter sd-lang-surface ${
          isSwitching ? 'sd-lang-switching' : ''
        }`}
        key={pathname}
      >
        {children}
      </main>

      {/* Footer (Forest #496B4A with Cream text) */}
      <footer
        className={`bg-[#496B4A] text-[#F5EBDD] mt-20 sd-lang-surface ${
          isSwitching ? 'sd-lang-switching' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand Column */}
            <div>
              <BrandLogo variant="light" />
              <p className="mt-4 text-[14px] leading-relaxed text-[#E5E8E0]">
                {t.footer.brandDesc}
              </p>
              <p className="mt-3 text-[12px] text-[#C9D3C2]">
                {lang === 'en'
                  ? 'Natural · Educational · Playful · Trusted.'
                  : 'Tự nhiên · Giáo dục · Vui tươi · Đáng tin cậy.'}
              </p>
            </div>

            {/* Navigation Column */}
            <div>
              <h3
                className="text-[15px] font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t.footer.shopHeading}
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E5E8E0]">
                <li>
                  <Link to="/shop" className="hover:text-white transition-colors">
                    {t.footer.allProducts}
                  </Link>
                </li>
                <li>
                  <Link to="/shop/age" className="hover:text-white transition-colors">
                    {lang === 'en' ? 'Shop by age' : 'Chọn theo độ tuổi'}
                  </Link>
                </li>
                <li>
                  <Link to="/shop/categories" className="hover:text-white transition-colors">
                    {lang === 'en' ? 'Learning goals' : 'Mục tiêu học tập'}
                  </Link>
                </li>
                <li>
                  <Link to="/toy-finder" className="hover:text-white transition-colors">
                    {t.common.toyFinder}
                  </Link>
                </li>
                <li>
                  <Link to="/campaign/mg026" className="hover:text-white transition-colors">
                    {t.footer.featuredMg026}
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-white transition-colors">
                    {t.footer.learningCorner}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Support & Policies Column */}
            <div>
              <h3
                className="text-[15px] font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t.footer.policyHeading}
              </h3>
              <ul className="space-y-2.5 text-[14px] text-[#E5E8E0]">
                <li>
                  <Link to="/privacy" className="hover:text-white transition-colors">
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link to="/returns" className="hover:text-white transition-colors">
                    {t.footer.returns}
                  </Link>
                </li>
                <li>
                  <Link to="/shipping" className="hover:text-white transition-colors">
                    {t.footer.shipping}
                  </Link>
                </li>
                <li>
                  <Link to="/dispute-resolution" className="hover:text-white transition-colors">
                    {t.footer.dispute}
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-white transition-colors">
                    {lang === 'en' ? 'FAQ' : 'Câu hỏi thường gặp'}
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    {t.common.contact}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h3
                className="text-[15px] font-bold text-white mb-4"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {t.footer.newsletterLabel}
              </h3>
              <p className="text-[13px] text-[#E5E8E0] mb-3 leading-relaxed">
                {lang === 'en'
                  ? 'Age-appropriate toy tips, seasonal offers, and helpful parenting articles.'
                  : 'Nhận gợi ý đồ chơi theo độ tuổi, ưu đãi mới và bài viết hữu ích dành cho phụ huynh.'}
              </p>
              <form onSubmit={handleFooterNewsletter} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder={t.footer.newsletterPlaceholder}
                  aria-label={t.footer.newsletterLabel}
                  className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-[#3A563B] text-white placeholder:text-[#C9D3C2] text-[13px] border border-[#6E8E6F] outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#C89B6D] text-white text-[13px] font-medium hover:bg-[#B88B5D] whitespace-nowrap shrink-0 transition-colors"
                >
                  {t.footer.newsletterSubmit}
                </button>
              </form>
              {footerStatus && (
                <p
                  className={`mt-2 text-[12px] ${
                    footerStatus.ok ? 'text-[#E8EDE4]' : 'text-[#F6D5C9]'
                  }`}
                >
                  {footerStatus.message}
                </p>
              )}

              <div className="mt-6 pt-4 border-t border-[#5D7F5E] text-[13px] text-[#D7E0D1] space-y-1.5">
                <p>
                  {lang === 'en'
                    ? 'Customer support is available via our Contact page.'
                    : 'Hỗ trợ khách hàng qua mục Liên hệ trên website.'}
                </p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                  <Link to="/about" className="hover:text-white transition-colors">
                    {t.footer.aboutUs}
                  </Link>
                  <Link to="/admin" className="hover:text-white transition-colors">
                    {lang === 'en' ? 'Store admin' : 'Quản trị cửa hàng'}
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-[#5D7F5E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#D7E0D1]">
            <p>{t.footer.copyright}</p>
            <p>{t.footer.demoDisclosure}</p>
          </div>
        </div>
      </footer>

      {/* Toast notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-2.5 bg-white border border-[#E5DACB] rounded-xl px-4 py-3 text-[13px] text-[#343B32] sd-toast-enter"
            style={{ boxShadow: 'var(--sd-shadow-elevated)' }}
          >
            {toast.tone === 'success' ? (
              <CheckCircle2 className="w-4 h-4 text-[#496B4A] shrink-0 mt-0.5" />
            ) : toast.tone === 'error' ? (
              <AlertCircle className="w-4 h-4 text-[#8F4A4A] shrink-0 mt-0.5" />
            ) : (
              <Info className="w-4 h-4 text-[#C89B6D] shrink-0 mt-0.5" />
            )}
            <span className="flex-1 leading-snug">{toast.text}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label={t.toasts.dismissAria}
              className="text-[#5C6459] hover:text-[#343B32]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Customer Login / Register Modal */}
      <AuthModal />
    </div>
  );
};
