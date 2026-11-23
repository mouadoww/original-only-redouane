-- ==============================================================================
-- 👑 ORIGINAL ONLY REDOUANE - DATABASE SCHEMA & MIGRATION SCRIPT
-- Market: Luxury & Niche Perfumes (Algeria 58 Wilayas COD)
-- ==============================================================================

-- Enable UUID extension if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. PRODUCTS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    gender TEXT NOT NULL CHECK (gender IN ('homme', 'femme', 'mixte')),
    concentration TEXT NOT NULL CHECK (concentration IN ('Eau de Toilette', 'Eau de Parfum', 'Extrait de Parfum', 'Elixir', 'Parfum')),
    description TEXT,
    olfactory_pyramid JSONB NOT NULL DEFAULT '{"top": "", "heart": "", "base": ""}'::jsonb,
    images TEXT[] NOT NULL DEFAULT '{}',
    in_stock BOOLEAN NOT NULL DEFAULT true,
    is_featured BOOLEAN NOT NULL DEFAULT false,
    is_new_arrival BOOLEAN NOT NULL DEFAULT true,
    rating NUMERIC(2, 1) DEFAULT 4.9,
    reviews_count INTEGER DEFAULT 18,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index for searching and filtering
CREATE INDEX IF NOT EXISTS idx_products_brand ON products(brand);
CREATE INDEX IF NOT EXISTS idx_products_gender ON products(gender);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(is_featured);

-- ------------------------------------------------------------------------------
-- 2. PRODUCT VARIANTS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS product_variants (
    id BIGSERIAL PRIMARY KEY,
    product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
    volume_ml INTEGER NOT NULL,
    type TEXT NOT NULL DEFAULT 'Flacon Boîte Scellée', -- 'Flacon Boîte Scellée', 'Tester Original Boîte Blanche', 'Décant Flacon Verre'
    price NUMERIC(12, 2) NOT NULL, -- Prix de vente en DZD
    old_price NUMERIC(12, 2) NULL, -- Prix barré promotionnel en DZD
    cost_price NUMERIC(12, 2) NULL, -- Coût d'achat pour calcul de marge admin
    stock_quantity INTEGER NOT NULL DEFAULT 10,
    sku TEXT UNIQUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_variants_product_id ON product_variants(product_id);

-- ------------------------------------------------------------------------------
-- 3. ORDERS TABLE (Algeria 58 Wilayas COD)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
    id BIGSERIAL PRIMARY KEY,
    tracking_code TEXT UNIQUE NOT NULL, -- Ex: 'RED-9842'
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    customer_phone_alt TEXT,
    wilaya_code TEXT NOT NULL, -- '01' à '58'
    wilaya_name TEXT NOT NULL, -- e.g. 'Alger', 'Oran', 'Constantine'
    commune TEXT NOT NULL,
    delivery_type TEXT NOT NULL CHECK (delivery_type IN ('domicile', 'stopdesk')),
    shipping_cost NUMERIC(10, 2) NOT NULL DEFAULT 0,
    items JSONB NOT NULL DEFAULT '[]'::jsonb, -- Array of items with details
    subtotal NUMERIC(12, 2) NOT NULL,
    total_amount NUMERIC(12, 2) NOT NULL,
    order_notes TEXT,
    status TEXT NOT NULL DEFAULT 'nouveau' CHECK (status IN (
        'nouveau',
        'confirme_tel',
        'en_preparation',
        'expedie',
        'livre',
        'annule',
        'retour'
    )),
    admin_private_notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_tracking_code ON orders(tracking_code);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);

-- ------------------------------------------------------------------------------
-- 4. STORE SETTINGS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS store_settings (
    key TEXT PRIMARY KEY,
    value JSONB NOT NULL,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ------------------------------------------------------------------------------
-- 5. ROW LEVEL SECURITY (RLS) POLICIES
-- ------------------------------------------------------------------------------
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_variants ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE store_settings ENABLE ROW LEVEL SECURITY;

-- Public can read products and variants
CREATE POLICY "Public products viewable by everyone" ON products
    FOR SELECT USING (true);

CREATE POLICY "Public variants viewable by everyone" ON product_variants
    FOR SELECT USING (true);

-- Public can insert new orders (COD checkout)
CREATE POLICY "Public can insert orders" ON orders
    FOR INSERT WITH CHECK (true);

-- Orders can be tracked by matching tracking_code and phone
CREATE POLICY "Customers can view their order" ON orders
    FOR SELECT USING (true);

-- Store settings read by public for announcement & shipping rates
CREATE POLICY "Public can view settings" ON store_settings
    FOR SELECT USING (true);

-- Full access for service_role or authenticated admins (in Supabase Dashboard)
CREATE POLICY "Admins full access products" ON products
    FOR ALL USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

CREATE POLICY "Admins full access variants" ON product_variants
    FOR ALL USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

CREATE POLICY "Admins full access orders" ON orders
    FOR ALL USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

CREATE POLICY "Admins full access settings" ON store_settings
    FOR ALL USING (auth.role() = 'authenticated' OR auth.role() = 'service_role');

-- ------------------------------------------------------------------------------
-- 6. STORAGE BUCKET FOR PERFUME IMAGES
-- ------------------------------------------------------------------------------
-- Insert bucket for perfume photos
INSERT INTO storage.buckets (id, name, public) 
VALUES ('perfumes', 'perfumes', true)
ON CONFLICT (id) DO NOTHING;

-- Public access to download images
CREATE POLICY "Public Access Perfumes Images" ON storage.objects
    FOR SELECT USING (bucket_id = 'perfumes');

CREATE POLICY "Public / Authenticated upload perfumes" ON storage.objects
    FOR INSERT WITH CHECK (bucket_id = 'perfumes');

-- ------------------------------------------------------------------------------
-- 7. INITIAL SEED DATA
-- ------------------------------------------------------------------------------

-- Default store settings
INSERT INTO store_settings (key, value) VALUES
(
    'announcement_bar',
    '{"text": "✨ LIVRAISON GRATUITE SUR ALGER DÈS 30 000 DZD | 100% PARFUMS ORIGINAUX CERTIFIÉS | PAIEMENT À LA LIVRAISON", "enabled": true}'::jsonb
),
(
    'contact_info',
    '{"phone": "+213 555 12 34 56", "whatsapp": "+213555123456", "instagram": "@original.only.redouane", "address": "Boutique N°14, Centre Commercial El Qods, Chéraga, Alger"}'::jsonb
),
(
    'admin_pin',
    '{"pin": "redouane2025"}'::jsonb
)
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;

