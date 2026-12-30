-- Stage B: Deployment-ready PostgreSQL / Supabase schema for SD Educational Toy Store
-- Project: INE3060 E-commerce — SD Wooden Toys D2C Proposal

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Roles & Users (linked to Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.user_roles (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('customer', 'admin', 'editor')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  phone text,
  city text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Categories & Products
CREATE TABLE IF NOT EXISTS public.categories (
  id text PRIMARY KEY,
  label text NOT NULL,
  description text NOT NULL DEFAULT '',
  sort_order int NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku text UNIQUE NOT NULL,
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  short_description text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  price_vnd integer NOT NULL CHECK (price_vnd >= 0),
  category_id text REFERENCES public.categories(id) ON DELETE SET NULL,
  age_ranges text[] NOT NULL DEFAULT '{}',
  age_metadata_verified boolean NOT NULL DEFAULT false,
  age_label text NOT NULL DEFAULT '',
  learning_goals text[] NOT NULL DEFAULT '{}',
  play_preferences text[] NOT NULL DEFAULT '{}',
  materials text NOT NULL DEFAULT '',
  dimensions text NOT NULL DEFAULT '',
  safety_info text NOT NULL DEFAULT '',
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  featured boolean NOT NULL DEFAULT false,
  active boolean NOT NULL DEFAULT true,
  is_hero_sku boolean NOT NULL DEFAULT false,
  origin text NOT NULL DEFAULT 'demo' CHECK (origin IN ('demo', 'official')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.product_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
  image_url text NOT NULL,
  alt_text text NOT NULL DEFAULT '',
  is_illustrative boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0
);

-- 3. Customers & Orders
CREATE TABLE IF NOT EXISTS public.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  customer_id uuid REFERENCES public.customers(id) ON DELETE SET NULL,
  shipping_address jsonb NOT NULL,
  shipping_method text NOT NULL CHECK (shipping_method IN ('standard', 'express')),
  shipping_fee integer NOT NULL DEFAULT 0 CHECK (shipping_fee >= 0),
  discount_code text,
  discount_amount integer NOT NULL DEFAULT 0 CHECK (discount_amount >= 0),
  subtotal integer NOT NULL CHECK (subtotal >= 0),
  total integer NOT NULL CHECK (total >= 0),
  payment_method text NOT NULL CHECK (payment_method IN ('cod', 'bank-transfer-demo', 'sandbox-demo')),
  status text NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled')),
  is_demo_order boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  sku text NOT NULL,
  product_name text NOT NULL,
  unit_price integer NOT NULL CHECK (unit_price >= 0),
  quantity integer NOT NULL CHECK (quantity > 0),
  line_total integer NOT NULL CHECK (line_total >= 0)
);

-- 4. Content, Promotions, Newsletter, Analytics
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'Góc học tập',
  content_sections jsonb NOT NULL DEFAULT '[]'::jsonb,
  featured_image_url text,
  published boolean NOT NULL DEFAULT false,
  views integer NOT NULL DEFAULT 0,
  likes integer NOT NULL DEFAULT 0,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.promotions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  description text NOT NULL DEFAULT '',
  discount_type text NOT NULL CHECK (discount_type IN ('percent', 'fixed')),
  value integer NOT NULL CHECK (value > 0),
  min_order_value integer NOT NULL DEFAULT 0,
  active boolean NOT NULL DEFAULT true,
  expires_at timestamptz
);

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  source text NOT NULL DEFAULT 'website',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.toy_finder_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  age_range text NOT NULL,
  learning_goals text[] NOT NULL DEFAULT '{}',
  play_preferences text[] NOT NULL DEFAULT '{}',
  budget_range text NOT NULL,
  recommended_skus text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.analytics_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_type text NOT NULL,
  label text,
  path text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Public read policies for storefront content
CREATE POLICY "Public can read active products" ON public.products
  FOR SELECT USING (active = true);

CREATE POLICY "Public can read categories" ON public.categories
  FOR SELECT USING (true);

CREATE POLICY "Public can read published blog posts" ON public.blog_posts
  FOR SELECT USING (published = true);

-- Admin write helper
CREATE OR REPLACE FUNCTION public.is_admin() RETURNS boolean
LANGUAGE sql SECURITY DEFINER STABLE AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role IN ('admin', 'editor')
  );
$$;

CREATE POLICY "Admins manage products" ON public.products
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins manage orders" ON public.orders
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY "Admins manage blog posts" ON public.blog_posts
  FOR ALL USING (public.is_admin()) WITH CHECK (public.is_admin());
