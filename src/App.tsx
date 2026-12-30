import React from 'react';
import { Layout } from './components/Layout';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { StoreProvider, useStore } from './context/StoreContext';
import { Link, RouterProvider, useRouter } from './lib/router';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { BlogPage } from './pages/BlogPage';
import { BrandKitPage } from './pages/BrandKitPage';
import { CampaignMG026Page } from './pages/CampaignMG026Page';
import { CartPage } from './pages/CartPage';
import { CatalogPage } from './pages/CatalogPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { HomePage } from './pages/HomePage';
import {
  AboutPage,
  AccountPage,
  ContactPage,
  FAQPage,
  PolicyPage,
} from './pages/InfoPages';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ToyFinderPage } from './pages/ToyFinderPage';

const AppRoutes: React.FC = () => {
  const { pathname } = useRouter();
  const { state } = useStore();
  const { t } = useLanguage();

  // Standalone Admin routes (separate management interface)
  if (pathname === '/admin/login') {
    return <AdminLoginPage />;
  }
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return state.adminLoggedIn ? <AdminDashboardPage /> : <AdminLoginPage />;
  }

  // Dynamic routes
  const productMatch = pathname.match(/^\/products\/([^/]+)\/?$/);
  const blogMatch = pathname.match(/^\/blog\/([^/]+)\/?$/);

  let content: React.ReactNode;
  if (pathname === '/' || pathname === '') {
    content = <HomePage />;
  } else if (pathname === '/shop') {
    content = <CatalogPage mode="all" />;
  } else if (pathname === '/shop/age') {
    content = <CatalogPage mode="age" />;
  } else if (pathname === '/shop/categories') {
    content = <CatalogPage mode="categories" />;
  } else if (productMatch) {
    content = <ProductDetailPage slug={decodeURIComponent(productMatch[1])} />;
  } else if (pathname === '/toy-finder') {
    content = <ToyFinderPage />;
  } else if (pathname === '/cart') {
    content = <CartPage />;
  } else if (pathname === '/checkout') {
    content = <CheckoutPage />;
  } else if (pathname === '/order-confirmation') {
    content = <OrderConfirmationPage />;
  } else if (pathname === '/campaign/mg026') {
    content = <CampaignMG026Page />;
  } else if (pathname === '/blog') {
    content = <BlogPage />;
  } else if (blogMatch) {
    content = <BlogArticlePage slug={decodeURIComponent(blogMatch[1])} />;
  } else if (pathname === '/about') {
    content = <AboutPage />;
  } else if (pathname === '/contact') {
    content = <ContactPage />;
  } else if (pathname === '/faq') {
    content = <FAQPage />;
  } else if (pathname === '/account') {
    content = <AccountPage tab="profile" />;
  } else if (pathname === '/account/orders') {
    content = <AccountPage tab="orders" />;
  } else if (pathname === '/privacy') {
    content = <PolicyPage policyKey="privacy" />;
  } else if (pathname === '/returns') {
    content = <PolicyPage policyKey="returns" />;
  } else if (pathname === '/dispute-resolution') {
    content = <PolicyPage policyKey="dispute" />;
  } else if (pathname === '/shipping') {
    content = <PolicyPage policyKey="shipping" />;
  } else if (pathname === '/brand-kit') {
    content = <BrandKitPage />;
  } else {
    content = (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <p className="text-[13px] font-semibold text-[#A67B4F]">404</p>
        <h1
          className="text-[30px] font-extrabold text-[#343B32]"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          {t.notFound.title}
        </h1>
        <p className="text-[15px] text-[#5C6459]">{t.notFound.desc}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="sd-btn sd-btn-primary inline-flex px-6 py-3 rounded-xl bg-[#496B4A] text-white text-[14px] font-semibold hover:bg-[#3A563B]"
          >
            {t.notFound.homeBtn}
          </Link>
          <Link
            to="/shop"
            className="sd-btn inline-flex px-6 py-3 rounded-xl border border-[#496B4A] text-[#496B4A] text-[14px] font-semibold hover:bg-[#E8EDE4]"
          >
            {t.notFound.shopBtn}
          </Link>
        </div>
      </div>
    );
  }

  return <Layout>{content}</Layout>;
};

export default function App() {
  return (
    <RouterProvider>
      <LanguageProvider>
        <StoreProvider>
          <AppRoutes />
        </StoreProvider>
      </LanguageProvider>
    </RouterProvider>
  );
}
