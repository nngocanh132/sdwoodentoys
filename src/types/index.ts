export type AgeRangeId = '1-2' | '2-3' | '3-5' | '6-plus';

export type LearningGoalId =
  | 'fine-motor'
  | 'logic'
  | 'problem-solving'
  | 'creativity'
  | 'color-shape'
  | 'early-math';

export type PlayPreferenceId =
  | 'stacking'
  | 'building'
  | 'matching-sorting'
  | 'creative'
  | 'independent'
  | 'family';

export type BudgetRangeId = 'under-300' | '300-500' | '500-1000' | 'over-1000';

export type ProductCategoryId =
  | 'blocks-construction'
  | 'sorting-puzzles'
  | 'math-counting'
  | 'logic-games'
  | 'creative-open-ended';

export type DataOrigin = 'demo' | 'official';

export type OrderStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

export type PaymentMethod = 'cod' | 'bank-transfer-demo' | 'sandbox-demo';

export type ShippingMethod = 'standard' | 'express';

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta: number;
  stock: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  price: number; // VND (demo price unless origin === 'official')
  imageUrl?: string; // Generated studio image path
  svgVariant:
    | 'mg026'
    | 'blocks'
    | 'math'
    | 'sorter'
    | 'tangram'
    | 'beads'
    | 'arch'
    | 'abacus'
    | 'balance'
    | 'clock';
  galleryUrls?: string[];
  imageIsIllustrative: boolean;
  ageRanges: AgeRangeId[];
  ageMetadataVerified: boolean;
  ageLabel: string;
  learningGoals: LearningGoalId[];
  playPreferences: PlayPreferenceId[];
  categoryId: ProductCategoryId;
  materials: string;
  dimensions: string;
  pieceCount?: string;
  safetyInfo: string;
  stock: number;
  featured: boolean;
  active: boolean;
  isHeroSku?: boolean;
  origin: DataOrigin;
  variants?: ProductVariant[];
}

export interface AgeRangeConfig {
  id: AgeRangeId;
  label: string;
  subtitle: string;
  minMonths: number;
  maxMonths: number | null;
}

export interface LearningGoalConfig {
  id: LearningGoalId;
  label: string;
  description: string;
  shortDesc: string;
}

export interface PlayPreferenceConfig {
  id: PlayPreferenceId;
  label: string;
  description: string;
}

export interface BudgetRangeConfig {
  id: BudgetRangeId;
  label: string;
  min: number;
  max: number | null;
}

export interface ProductCategoryConfig {
  id: ProductCategoryId;
  label: string;
  description: string;
}

export interface ToyFinderWeights {
  learningGoals: number; // default 45
  playPreferences: number; // default 30
  budgetFit: number; // default 25
}

export interface ToyFinderConfig {
  ageRanges: AgeRangeConfig[];
  learningGoals: LearningGoalConfig[];
  playPreferences: PlayPreferenceConfig[];
  budgetRanges: BudgetRangeConfig[];
  weights: ToyFinderWeights;
}

export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;
  sku: string;
  name: string;
  variantLabel?: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderCustomerInfo {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  ward: string;
  district: string;
  city: string;
  note?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string; // Authenticated customer account ID
  createdAt: string;
  customer: OrderCustomerInfo;
  items: OrderItem[];
  subtotal: number;
  discountCode?: string;
  discountAmount: number;
  shippingMethod: ShippingMethod;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  isDemoOrder: boolean;
}

export interface DiscountCode {
  id: string;
  code: string;
  description: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrderValue: number;
  active: boolean;
  expiryLabel: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  authorLabel: string;
  imageUrl?: string;
  svgTheme: 'age-guide' | 'categories' | 'play-learning' | 'care' | 'mg026';
  imageIsIllustrative: boolean;
  sections: { heading: string; paragraphs: string[] }[];
  relatedProductIds: string[];
  published: boolean;
  views: number;
  likes: number;
}

export interface CampaignConfig {
  sku: string;
  headline: string;
  subheadline: string;
  customerInsight: string;
  bigIdea: string;
  keyMessage: string;
  offer: string;
  period: string;
  targetAudience: string;
  ctaLabel: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  customerProblem: string[];
  verifiedHighlights: string[];
  faqs: { question: string; answer: string }[];
  publishedExternally: boolean;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  createdAt: string;
  source: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface AnalyticsEvent {
  id: string;
  type:
    | 'page_view'
    | 'product_view'
    | 'mg026_view'
    | 'toy_finder_start'
    | 'toy_finder_complete'
    | 'add_to_cart'
    | 'checkout_start'
    | 'order_complete'
    | 'newsletter_subscribe'
    | 'blog_view';
  label?: string;
  path?: string;
  timestamp: string;
}

export interface CustomerProfile {
  fullName: string;
  email: string;
  phone: string;
  city: string;
}

export interface CustomerAccount {
  id: string;
  role: 'customer';
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address?: string;
  passwordHash: string;
  createdAt: string;
}

export interface PendingShoppingAction {
  type: 'add-to-cart' | 'buy-now' | 'checkout';
  productId?: string;
  quantity?: number;
  variantId?: string;
  productName?: string;
}

export interface StoreState {
  products: Product[];
  categories: ProductCategoryConfig[];
  toyFinderConfig: ToyFinderConfig;
  cart: CartItem[];
  orders: Order[];
  blogPosts: BlogArticle[];
  campaign: CampaignConfig;
  discounts: DiscountCode[];
  subscribers: NewsletterSubscriber[];
  contactMessages: ContactMessage[];
  events: AnalyticsEvent[];
  customerAccounts: CustomerAccount[];
  currentCustomerId: string | null;
  customerProfile: CustomerProfile | null;
  adminLoggedIn: boolean;
  adminEmail: string | null;
  likedBlogIds: string[];
  appliedDiscountCode: string | null;
}
