import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createInitialStoreState } from '../data/seed';
import { hashPasswordDemo } from '../lib/auth';
import { isValidProvince, normalizeLegacyProvince } from '../data/vietnamProvinces';
import { formatVND, generateId, generateOrderNumber } from '../lib/format';
import { useRouter } from '../lib/router';
import { useLanguage } from './LanguageContext';
import { localizeProduct } from '../i18n/contentEn';
import {
  AnalyticsEvent,
  BlogArticle,
  CampaignConfig,
  CartItem,
  ContactMessage,
  CustomerAccount,
  CustomerProfile,
  DiscountCode,
  Order,
  OrderCustomerInfo,
  OrderStatus,
  PaymentMethod,
  PendingShoppingAction,
  Product,
  ProductCategoryConfig,
  ShippingMethod,
  StoreState,
  ToyFinderConfig,
} from '../types';

const STORAGE_KEY = 'sd_wooden_toys_store_v2';
const LEGACY_STORAGE_KEY = 'sd_wooden_toys_store_v1';

export const FREE_SHIPPING_THRESHOLD = 600000;
export const STANDARD_SHIPPING_FEE = 30000;
export const EXPRESS_SHIPPING_FEE = 55000;

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'error' | 'info';
}

interface CartTotals {
  items: Array<{
    item: CartItem;
    product: Product;
    variantLabel?: string;
    unitPrice: number;
    maxStock: number;
    lineTotal: number;
  }>;
  itemCount: number;
  subtotal: number;
  discountCode: DiscountCode | null;
  discountAmount: number;
  standardShippingFee: number;
  totalBeforeShipping: number;
  freeShippingRemaining: number;
}

interface StoreContextValue {
  state: StoreState;
  currentCustomer: CustomerAccount | null;
  authModalOpen: boolean;
  authModalMode: 'login' | 'register';
  pendingAction: PendingShoppingAction | null;
  openAuthModal: (mode?: 'login' | 'register', pending?: PendingShoppingAction) => void;
  closeAuthModal: () => void;
  registerCustomer: (payload: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
    city: string;
  }) => Promise<{ ok: boolean; message: string }>;
  loginCustomer: (email: string, password: string) => Promise<{ ok: boolean; message: string }>;
  logoutCustomer: () => void;
  updateCustomerAccount: (payload: {
    fullName: string;
    phone: string;
    city: string;
    address?: string;
  }) => { ok: boolean; message: string };
  getCustomerOrders: () => Order[];
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  pushToast: (text: string, tone?: ToastMessage['tone']) => void;
  cartTotals: CartTotals;
  addToCart: (productId: string, quantity?: number, variantId?: string) => boolean;
  requestBuyNow: (productId: string, quantity?: number, variantId?: string) => void;
  updateCartQty: (productId: string, quantity: number, variantId?: string) => void;
  removeFromCart: (productId: string, variantId?: string) => void;
  clearCart: () => void;
  applyDiscountCode: (code: string) => { ok: boolean; message: string };
  removeDiscountCode: () => void;
  placeOrder: (payload: {
    customer: OrderCustomerInfo;
    shippingMethod: ShippingMethod;
    paymentMethod: PaymentMethod;
  }) => { ok: boolean; order?: Order; message?: string };
  subscribeNewsletter: (email: string, source?: string) => { ok: boolean; message: string };
  submitContact: (payload: Omit<ContactMessage, 'id' | 'createdAt'>) => void;
  trackEvent: (type: AnalyticsEvent['type'], label?: string, path?: string) => void;
  incrementBlogView: (blogId: string) => void;
  toggleBlogLike: (blogId: string) => void;
  saveCustomerProfile: (profile: CustomerProfile | null) => void;
  // Admin actions (simulated browser-only environment, separate from customer accounts)
  adminSignIn: (email: string) => void;
  adminSignOut: () => void;
  upsertProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  toggleProductActive: (productId: string) => void;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  upsertCategory: (category: ProductCategoryConfig) => void;
  upsertBlogPost: (post: BlogArticle) => void;
  deleteBlogPost: (postId: string) => void;
  updateCampaign: (campaign: CampaignConfig) => void;
  upsertDiscount: (discount: DiscountCode) => void;
  deleteDiscount: (discountId: string) => void;
  updateToyFinderConfig: (config: ToyFinderConfig) => void;
  resetDemoData: () => void;
  exportStateJson: () => string;
}

function loadState(): StoreState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const base = createInitialStoreState();
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoreState>;
      return {
        ...base,
        ...parsed,
        products:
          Array.isArray(parsed.products) && parsed.products.length > 0
            ? parsed.products
            : base.products,
        categories:
          Array.isArray(parsed.categories) && parsed.categories.length > 0
            ? parsed.categories
            : base.categories,
        blogPosts:
          Array.isArray(parsed.blogPosts) && parsed.blogPosts.length > 0
            ? parsed.blogPosts
            : base.blogPosts,
        customerAccounts: Array.isArray(parsed.customerAccounts) ? parsed.customerAccounts : [],
        currentCustomerId: parsed.currentCustomerId ?? null,
        toyFinderConfig: parsed.toyFinderConfig ?? base.toyFinderConfig,
        campaign: parsed.campaign ?? base.campaign,
      };
    }

    // Preserve customer accounts, cart, and orders from previous storage version while refreshing default copy
    const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as Partial<StoreState>;
      return {
        ...base,
        cart: Array.isArray(legacy.cart) ? legacy.cart : [],
        orders: Array.isArray(legacy.orders) ? legacy.orders : base.orders,
        subscribers: Array.isArray(legacy.subscribers) ? legacy.subscribers : [],
        contactMessages: Array.isArray(legacy.contactMessages) ? legacy.contactMessages : [],
        customerAccounts: Array.isArray(legacy.customerAccounts) ? legacy.customerAccounts : [],
        currentCustomerId: legacy.currentCustomerId ?? null,
        customerProfile: legacy.customerProfile ?? null,
        likedBlogIds: Array.isArray(legacy.likedBlogIds) ? legacy.likedBlogIds : [],
        appliedDiscountCode: legacy.appliedDiscountCode ?? null,
      };
    }

    return base;
  } catch {
    return createInitialStoreState();
  }
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { navigate } = useRouter();
  const { lang, t } = useLanguage();
  const [state, setState] = useState<StoreState>(() => loadState());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [pendingAction, setPendingAction] = useState<PendingShoppingAction | null>(null);

  const currentCustomer = useMemo<CustomerAccount | null>(() => {
    if (!state.currentCustomerId) return null;
    return state.customerAccounts.find((c) => c.id === state.currentCustomerId) ?? null;
  }, [state.customerAccounts, state.currentCustomerId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'success') => {
      const id = generateId('toast');
      setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3200);
    },
    []
  );

  const trackEvent = useCallback(
    (type: AnalyticsEvent['type'], label?: string, path?: string) => {
      setState((prev) => ({
        ...prev,
        events: [
          ...prev.events.slice(-499),
          {
            id: generateId('evt'),
            type,
            label,
            path: path ?? window.location.pathname,
            timestamp: new Date().toISOString(),
          },
        ],
      }));
    },
    []
  );

  const cartTotals = useMemo<CartTotals>(() => {
    const items: CartTotals['items'] = [];
    for (const item of state.cart) {
      const product = state.products.find((p) => p.id === item.productId && p.active);
      if (!product) continue;
      const variant = item.variantId
        ? product.variants?.find((v) => v.id === item.variantId)
        : undefined;
      const unitPrice = product.price + (variant?.priceDelta ?? 0);
      const maxStock = variant ? variant.stock : product.stock;
      items.push({
        item,
        product,
        variantLabel: variant?.label,
        unitPrice,
        maxStock,
        lineTotal: unitPrice * item.quantity,
      });
    }

    const itemCount = items.reduce((acc, row) => acc + row.item.quantity, 0);
    const subtotal = items.reduce((acc, row) => acc + row.lineTotal, 0);

    const activeDiscount = state.appliedDiscountCode
      ? state.discounts.find(
          (d) =>
            d.active &&
            d.code.toUpperCase() === state.appliedDiscountCode?.toUpperCase() &&
            subtotal >= d.minOrderValue
        ) ?? null
      : null;

    let discountAmount = 0;
    if (activeDiscount) {
      discountAmount =
        activeDiscount.type === 'percent'
          ? Math.round((subtotal * activeDiscount.value) / 100)
          : Math.min(activeDiscount.value, subtotal);
    }

    const totalBeforeShipping = Math.max(0, subtotal - discountAmount);
    const standardShippingFee =
      totalBeforeShipping === 0 || totalBeforeShipping >= FREE_SHIPPING_THRESHOLD
        ? 0
        : STANDARD_SHIPPING_FEE;
    const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - totalBeforeShipping);

    return {
      items,
      itemCount,
      subtotal,
      discountCode: activeDiscount,
      discountAmount,
      standardShippingFee,
      totalBeforeShipping,
      freeShippingRemaining,
    };
  }, [state.cart, state.products, state.discounts, state.appliedDiscountCode]);

  const openAuthModal = useCallback(
    (mode: 'login' | 'register' = 'login', pending?: PendingShoppingAction) => {
      setAuthModalMode(mode);
      if (pending) {
        setPendingAction(pending);
      } else {
        setPendingAction(null);
      }
      setAuthModalOpen(true);
    },
    []
  );

  const closeAuthModal = useCallback(() => {
    setAuthModalOpen(false);
    setPendingAction(null);
  }, []);

  const performAuthorizedAddToCart = useCallback(
    (productId: string, quantity = 1, variantId?: string): boolean => {
      const product = state.products.find((p) => p.id === productId && p.active);
      if (!product) {
        pushToast(t.toasts.productUnavailable, 'error');
        return false;
      }
      const chosenVariant =
        variantId && product.variants
          ? product.variants.find((v) => v.id === variantId)
          : product.variants?.[0];
      const maxStock = chosenVariant ? chosenVariant.stock : product.stock;
      if (maxStock <= 0) {
        pushToast(t.toasts.productOutOfStock, 'error');
        return false;
      }

      const resolvedVariantId = chosenVariant?.id;
      let addedOk = true;
      setState((prev) => {
        const existingIdx = prev.cart.findIndex(
          (c) => c.productId === productId && c.variantId === resolvedVariantId
        );
        const nextCart = [...prev.cart];
        if (existingIdx >= 0) {
          const nextQty = Math.min(maxStock, nextCart[existingIdx].quantity + quantity);
          if (nextQty === nextCart[existingIdx].quantity) {
            addedOk = false;
            return prev;
          }
          nextCart[existingIdx] = { ...nextCart[existingIdx], quantity: nextQty };
        } else {
          nextCart.push({
            productId,
            variantId: resolvedVariantId,
            quantity: Math.min(maxStock, Math.max(1, quantity)),
          });
        }
        return {
          ...prev,
          cart: nextCart,
          events: [
            ...prev.events.slice(-499),
            {
              id: generateId('evt'),
              type: 'add_to_cart',
              label: product.sku,
              path: window.location.pathname,
              timestamp: new Date().toISOString(),
            },
          ],
        };
      });

      const localizedName = localizeProduct(product, lang).name;
      if (addedOk) {
        pushToast(t.toasts.addedToCart(localizedName), 'success');
      } else {
        pushToast(t.toasts.maxStockReached(maxStock), 'info');
      }
      return addedOk;
    },
    [state.products, pushToast, lang, t]
  );

  // Strict authorization guard on addToCart
  const addToCart = useCallback(
    (productId: string, quantity = 1, variantId?: string): boolean => {
      if (!currentCustomer) {
        const product = state.products.find((p) => p.id === productId);
        openAuthModal('login', {
          type: 'add-to-cart',
          productId,
          quantity,
          variantId,
          productName: product ? localizeProduct(product, lang).name : undefined,
        });
        return false;
      }
      return performAuthorizedAddToCart(productId, quantity, variantId);
    },
    [currentCustomer, state.products, openAuthModal, performAuthorizedAddToCart, lang]
  );

  const requestBuyNow = useCallback(
    (productId: string, quantity = 1, variantId?: string) => {
      if (!currentCustomer) {
        const product = state.products.find((p) => p.id === productId);
        openAuthModal('login', {
          type: 'buy-now',
          productId,
          quantity,
          variantId,
          productName: product ? localizeProduct(product, lang).name : undefined,
        });
        return;
      }
      const ok = performAuthorizedAddToCart(productId, quantity, variantId);
      if (ok) navigate('/checkout');
    },
    [currentCustomer, state.products, openAuthModal, performAuthorizedAddToCart, navigate, lang]
  );

  const runPendingActionAfterAuth = useCallback(
    (action: PendingShoppingAction | null) => {
      if (!action) return;
      if (action.type === 'checkout') {
        navigate('/checkout');
        return;
      }
      if (action.productId) {
        const ok = performAuthorizedAddToCart(
          action.productId,
          action.quantity ?? 1,
          action.variantId
        );
        if (action.type === 'buy-now' && ok) {
          navigate('/checkout');
        }
      }
    },
    [navigate, performAuthorizedAddToCart]
  );

  const registerCustomer = useCallback(
    async (payload: {
      fullName: string;
      email: string;
      phone: string;
      password: string;
      city: string;
    }): Promise<{ ok: boolean; message: string }> => {
      const email = payload.email.trim().toLowerCase();
      const fullName = payload.fullName.trim();
      const phone = payload.phone.trim();

      if (!fullName) {
        return { ok: false, message: t.validation.enterFullName };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return { ok: false, message: t.validation.enterValidEmail };
      }
      if (!/^[0-9+\s]{8,13}$/.test(phone)) {
        return { ok: false, message: t.validation.enterValidPhone };
      }
      if (payload.password.length < 6) {
        return { ok: false, message: t.validation.passwordMin };
      }
      if (state.customerAccounts.some((c) => c.email.toLowerCase() === email)) {
        return { ok: false, message: t.validation.emailExists };
      }

      const normalizedCity = normalizeLegacyProvince(payload.city);
      if (!normalizedCity || !isValidProvince(normalizedCity)) {
        return { ok: false, message: t.validation.selectValidProvince };
      }

      const passwordHash = await hashPasswordDemo(payload.password);
      const newAccount: CustomerAccount = {
        id: generateId('cust'),
        role: 'customer',
        fullName,
        email,
        phone,
        city: normalizedCity,
        passwordHash,
        createdAt: new Date().toISOString(),
      };

      const savedAction = pendingAction;
      setState((prev) => ({
        ...prev,
        customerAccounts: [newAccount, ...prev.customerAccounts],
        currentCustomerId: newAccount.id,
        customerProfile: {
          fullName: newAccount.fullName,
          email: newAccount.email,
          phone: newAccount.phone,
          city: newAccount.city,
        },
      }));

      setAuthModalOpen(false);
      setPendingAction(null);
      pushToast(t.toasts.welcomeNewAccount(newAccount.fullName), 'success');
      runPendingActionAfterAuth(savedAction);
      return { ok: true, message: t.validation.registerSuccess };
    },
    [state.customerAccounts, pendingAction, pushToast, runPendingActionAfterAuth, t]
  );

  const loginCustomer = useCallback(
    async (emailRaw: string, password: string): Promise<{ ok: boolean; message: string }> => {
      const email = emailRaw.trim().toLowerCase();
      if (!email || !password) {
        return { ok: false, message: t.validation.enterEmailPassword };
      }
      const account = state.customerAccounts.find((c) => c.email.toLowerCase() === email);
      if (!account) {
        return { ok: false, message: t.validation.accountNotFound };
      }
      const passwordHash = await hashPasswordDemo(password);
      if (account.passwordHash !== passwordHash) {
        return { ok: false, message: t.validation.wrongPassword };
      }

      const savedAction = pendingAction;
      setState((prev) => ({
        ...prev,
        currentCustomerId: account.id,
        customerProfile: {
          fullName: account.fullName,
          email: account.email,
          phone: account.phone,
          city: account.city,
        },
      }));

      setAuthModalOpen(false);
      setPendingAction(null);
      pushToast(t.toasts.welcomeBack(account.fullName), 'success');
      runPendingActionAfterAuth(savedAction);
      return { ok: true, message: t.validation.loginSuccess };
    },
    [state.customerAccounts, pendingAction, pushToast, runPendingActionAfterAuth, t]
  );

  const logoutCustomer = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentCustomerId: null,
      // Cart is intentionally preserved across customer logout/login
    }));
    pushToast(t.toasts.loggedOut, 'info');
  }, [pushToast, t]);

  const updateCustomerAccount = useCallback(
    (payload: {
      fullName: string;
      phone: string;
      city: string;
      address?: string;
    }): { ok: boolean; message: string } => {
      if (!currentCustomer) {
        return { ok: false, message: t.validation.loginRequiredProfile };
      }
      if (!payload.fullName.trim()) {
        return { ok: false, message: t.validation.fullNameRequired };
      }
      const normalizedCity = normalizeLegacyProvince(payload.city);
      if (!normalizedCity || !isValidProvince(normalizedCity)) {
        return { ok: false, message: t.validation.selectValidProvince };
      }
      setState((prev) => ({
        ...prev,
        customerAccounts: prev.customerAccounts.map((c) =>
          c.id === currentCustomer.id
            ? {
                ...c,
                fullName: payload.fullName.trim(),
                phone: payload.phone.trim(),
                city: normalizedCity,
                address: payload.address?.trim() ?? '',
              }
            : c
        ),
        customerProfile: {
          fullName: payload.fullName.trim(),
          email: currentCustomer.email,
          phone: payload.phone.trim(),
          city: normalizedCity,
        },
      }));
      pushToast(t.toasts.profileUpdated, 'success');
      return { ok: true, message: t.validation.profileSuccess };
    },
    [currentCustomer, pushToast, t]
  );

  const getCustomerOrders = useCallback((): Order[] => {
    if (!currentCustomer) return [];
    return state.orders.filter((o) => o.customerId === currentCustomer.id);
  }, [currentCustomer, state.orders]);

  const updateCartQty = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      const product = state.products.find((p) => p.id === productId);
      if (!product) return;
      const variant = variantId ? product.variants?.find((v) => v.id === variantId) : undefined;
      const maxStock = variant ? variant.stock : product.stock;

      if (quantity <= 0) {
        setState((prev) => ({
          ...prev,
          cart: prev.cart.filter(
            (c) => !(c.productId === productId && c.variantId === variantId)
          ),
        }));
        return;
      }

      if (quantity > maxStock) {
        pushToast(t.toasts.onlyLeft(maxStock), 'info');
      }

      setState((prev) => ({
        ...prev,
        cart: prev.cart.map((c) =>
          c.productId === productId && c.variantId === variantId
            ? { ...c, quantity: Math.min(maxStock, quantity) }
            : c
        ),
      }));
    },
    [state.products, pushToast, t]
  );

  const removeFromCart = useCallback(
    (productId: string, variantId?: string) => {
      setState((prev) => ({
        ...prev,
        cart: prev.cart.filter(
          (c) => !(c.productId === productId && c.variantId === variantId)
        ),
      }));
      pushToast(t.toasts.removedFromCart, 'info');
    },
    [pushToast, t]
  );

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [], appliedDiscountCode: null }));
  }, []);

  const applyDiscountCode = useCallback(
    (rawCode: string): { ok: boolean; message: string } => {
      const clean = rawCode.trim().toUpperCase();
      if (!clean) return { ok: false, message: t.validation.enterDiscount };
      const found = state.discounts.find((d) => d.code.toUpperCase() === clean);
      if (!found || !found.active) {
        return { ok: false, message: t.validation.discountInvalid };
      }
      if (cartTotals.subtotal < found.minOrderValue) {
        return {
          ok: false,
          message: t.validation.discountMinOrder(formatVND(found.minOrderValue, lang), clean),
        };
      }
      setState((prev) => ({ ...prev, appliedDiscountCode: found.code }));
      return { ok: true, message: t.validation.discountApplied(found.code) };
    },
    [state.discounts, cartTotals.subtotal, lang, t]
  );

  const removeDiscountCode = useCallback(() => {
    setState((prev) => ({ ...prev, appliedDiscountCode: null }));
  }, []);

  const placeOrder = useCallback(
    (payload: {
      customer: OrderCustomerInfo;
      shippingMethod: ShippingMethod;
      paymentMethod: PaymentMethod;
    }): { ok: boolean; order?: Order; message?: string } => {
      // Real authorization check — prevent unauthenticated order creation
      if (!currentCustomer) {
        openAuthModal('login', { type: 'checkout' });
        return {
          ok: false,
          message: t.validation.loginRequiredOrder,
        };
      }

      if (cartTotals.items.length === 0) {
        return { ok: false, message: t.validation.emptyCartOrder };
      }

      // Re-validate stock before creating order
      for (const row of cartTotals.items) {
        if (row.maxStock < row.item.quantity) {
          return {
            ok: false,
            message: t.validation.itemInsufficientStock(
              localizeProduct(row.product, lang).name,
              row.maxStock
            ),
          };
        }
      }

      const shippingFee =
        payload.shippingMethod === 'express'
          ? EXPRESS_SHIPPING_FEE
          : cartTotals.totalBeforeShipping >= FREE_SHIPPING_THRESHOLD
          ? 0
          : STANDARD_SHIPPING_FEE;

      const order: Order = {
        id: generateId('ord'),
        orderNumber: generateOrderNumber(),
        customerId: currentCustomer.id,
        createdAt: new Date().toISOString(),
        customer: payload.customer,
        items: cartTotals.items.map((row) => ({
          productId: row.product.id,
          sku: row.product.sku,
          name: row.product.name,
          variantLabel: row.variantLabel,
          unitPrice: row.unitPrice,
          quantity: row.item.quantity,
          lineTotal: row.lineTotal,
        })),
        subtotal: cartTotals.subtotal,
        discountCode: cartTotals.discountCode?.code,
        discountAmount: cartTotals.discountAmount,
        shippingMethod: payload.shippingMethod,
        shippingFee,
        total: Math.max(0, cartTotals.subtotal - cartTotals.discountAmount + shippingFee),
        paymentMethod: payload.paymentMethod,
        status: 'Pending',
        isDemoOrder: true,
      };

      setState((prev) => {
        const nextProducts = prev.products.map((p) => {
          const orderedRows = cartTotals.items.filter((row) => row.product.id === p.id);
          if (orderedRows.length === 0) return p;
          const totalOrdered = orderedRows.reduce((acc, r) => acc + r.item.quantity, 0);
          const nextVariants = p.variants?.map((v) => {
            const matched = orderedRows.find((r) => r.item.variantId === v.id);
            return matched ? { ...v, stock: Math.max(0, v.stock - matched.item.quantity) } : v;
          });
          return {
            ...p,
            stock: Math.max(0, p.stock - totalOrdered),
            variants: nextVariants,
          };
        });

        return {
          ...prev,
          products: nextProducts,
          orders: [order, ...prev.orders],
          cart: [],
          appliedDiscountCode: null,
          events: [
            ...prev.events.slice(-499),
            {
              id: generateId('evt'),
              type: 'order_complete',
              label: order.orderNumber,
              path: '/order-confirmation',
              timestamp: order.createdAt,
            },
          ],
        };
      });

      return { ok: true, order };
    },
    [currentCustomer, openAuthModal, cartTotals, lang, t]
  );

  const subscribeNewsletter = useCallback(
    (rawEmail: string, source = 'website'): { ok: boolean; message: string } => {
      const email = rawEmail.trim().toLowerCase();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        return { ok: false, message: t.validation.enterValidEmail };
      }
      if (state.subscribers.some((s) => s.email.toLowerCase() === email)) {
        return { ok: false, message: t.validation.emailAlreadySubscribed };
      }
      setState((prev) => ({
        ...prev,
        subscribers: [
          {
            id: generateId('sub'),
            email,
            createdAt: new Date().toISOString(),
            source,
          },
          ...prev.subscribers,
        ],
        events: [
          ...prev.events.slice(-499),
          {
            id: generateId('evt'),
            type: 'newsletter_subscribe',
            label: source,
            path: window.location.pathname,
            timestamp: new Date().toISOString(),
          },
        ],
      }));
      return {
        ok: true,
        message: t.validation.subscribeSuccess,
      };
    },
    [state.subscribers, t]
  );

  const submitContact = useCallback(
    (payload: Omit<ContactMessage, 'id' | 'createdAt'>) => {
      setState((prev) => ({
        ...prev,
        contactMessages: [
          {
            id: generateId('msg'),
            ...payload,
            createdAt: new Date().toISOString(),
          },
          ...prev.contactMessages,
        ],
      }));
      pushToast(t.toasts.contactSent, 'success');
    },
    [pushToast, t]
  );

  const incrementBlogView = useCallback((blogId: string) => {
    setState((prev) => ({
      ...prev,
      blogPosts: prev.blogPosts.map((b) =>
        b.id === blogId ? { ...b, views: b.views + 1 } : b
      ),
      events: [
        ...prev.events.slice(-499),
        {
          id: generateId('evt'),
          type: 'blog_view',
          label: blogId,
          path: window.location.pathname,
          timestamp: new Date().toISOString(),
        },
      ],
    }));
  }, []);

  const toggleBlogLike = useCallback((blogId: string) => {
    setState((prev) => {
      const alreadyLiked = prev.likedBlogIds.includes(blogId);
      return {
        ...prev,
        likedBlogIds: alreadyLiked
          ? prev.likedBlogIds.filter((id) => id !== blogId)
          : [...prev.likedBlogIds, blogId],
        blogPosts: prev.blogPosts.map((b) =>
          b.id === blogId
            ? { ...b, likes: Math.max(0, b.likes + (alreadyLiked ? -1 : 1)) }
            : b
        ),
      };
    });
  }, []);

  const saveCustomerProfile = useCallback((profile: CustomerProfile | null) => {
    setState((prev) => ({ ...prev, customerProfile: profile }));
  }, []);

  // Admin simulated auth
  const adminSignIn = useCallback((email: string) => {
    setState((prev) => ({
      ...prev,
      adminLoggedIn: true,
      adminEmail: email.trim() || 'admin-demo@sd-project.local',
    }));
  }, []);

  const adminSignOut = useCallback(() => {
    setState((prev) => ({ ...prev, adminLoggedIn: false, adminEmail: null }));
  }, []);

  const upsertProduct = useCallback(
    (product: Product) => {
      setState((prev) => {
        const exists = prev.products.some((p) => p.id === product.id);
        return {
          ...prev,
          products: exists
            ? prev.products.map((p) => (p.id === product.id ? product : p))
            : [product, ...prev.products],
        };
      });
      pushToast(t.toasts.productSaved, 'success');
    },
    [pushToast, t]
  );

  const deleteProduct = useCallback(
    (productId: string) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== productId),
        cart: prev.cart.filter((c) => c.productId !== productId),
      }));
      pushToast(t.toasts.productDeleted, 'info');
    },
    [pushToast, t]
  );

  const toggleProductActive = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === productId ? { ...p, active: !p.active } : p
      ),
    }));
  }, []);

  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
      }));
      pushToast(t.toasts.orderStatusUpdated, 'success');
    },
    [pushToast, t]
  );

  const upsertCategory = useCallback(
    (category: ProductCategoryConfig) => {
      setState((prev) => {
        const exists = prev.categories.some((c) => c.id === category.id);
        return {
          ...prev,
          categories: exists
            ? prev.categories.map((c) => (c.id === category.id ? category : c))
            : [...prev.categories, category],
        };
      });
      pushToast(t.toasts.categorySaved, 'success');
    },
    [pushToast, t]
  );

  const upsertBlogPost = useCallback(
    (post: BlogArticle) => {
      setState((prev) => {
        const exists = prev.blogPosts.some((b) => b.id === post.id);
        return {
          ...prev,
          blogPosts: exists
            ? prev.blogPosts.map((b) => (b.id === post.id ? post : b))
            : [post, ...prev.blogPosts],
        };
      });
      pushToast(t.toasts.blogSaved, 'success');
    },
    [pushToast, t]
  );

  const deleteBlogPost = useCallback(
    (postId: string) => {
      setState((prev) => ({
        ...prev,
        blogPosts: prev.blogPosts.filter((b) => b.id !== postId),
      }));
      pushToast(t.toasts.blogDeleted, 'info');
    },
    [pushToast, t]
  );

  const updateCampaign = useCallback(
    (campaign: CampaignConfig) => {
      setState((prev) => ({ ...prev, campaign }));
      pushToast(t.toasts.campaignSaved, 'success');
    },
    [pushToast, t]
  );

  const upsertDiscount = useCallback(
    (discount: DiscountCode) => {
      setState((prev) => {
        const exists = prev.discounts.some((d) => d.id === discount.id);
        return {
          ...prev,
          discounts: exists
            ? prev.discounts.map((d) => (d.id === discount.id ? discount : d))
            : [discount, ...prev.discounts],
        };
      });
      pushToast(t.toasts.discountSaved, 'success');
    },
    [pushToast, t]
  );

  const deleteDiscount = useCallback(
    (discountId: string) => {
      setState((prev) => ({
        ...prev,
        discounts: prev.discounts.filter((d) => d.id !== discountId),
      }));
      pushToast(t.toasts.discountDeleted, 'info');
    },
    [pushToast, t]
  );

  const updateToyFinderConfig = useCallback(
    (config: ToyFinderConfig) => {
      setState((prev) => ({ ...prev, toyFinderConfig: config }));
      pushToast(t.toasts.toyFinderSaved, 'success');
    },
    [pushToast, t]
  );

  const resetDemoData = useCallback(() => {
    const fresh = createInitialStoreState();
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    pushToast(t.toasts.demoReset, 'info');
  }, [pushToast, t]);

  const exportStateJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  return (
    <StoreContext.Provider
      value={{
        state,
        currentCustomer,
        authModalOpen,
        authModalMode,
        pendingAction,
        openAuthModal,
        closeAuthModal,
        registerCustomer,
        loginCustomer,
        logoutCustomer,
        updateCustomerAccount,
        getCustomerOrders,
        toasts,
        dismissToast,
        pushToast,
        cartTotals,
        addToCart,
        requestBuyNow,
        updateCartQty,
        removeFromCart,
        clearCart,
        applyDiscountCode,
        removeDiscountCode,
        placeOrder,
        subscribeNewsletter,
        submitContact,
        trackEvent,
        incrementBlogView,
        toggleBlogLike,
        saveCustomerProfile,
        adminSignIn,
        adminSignOut,
        upsertProduct,
        deleteProduct,
        toggleProductActive,
        updateOrderStatus,
        upsertCategory,
        upsertBlogPost,
        deleteBlogPost,
        updateCampaign,
        upsertDiscount,
        deleteDiscount,
        updateToyFinderConfig,
        resetDemoData,
        exportStateJson,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
