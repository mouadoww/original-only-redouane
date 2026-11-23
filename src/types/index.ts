// ==============================================================================
// 👑 ORIGINAL ONLY REDOUANE - CORE TYPES
// ==============================================================================

export type Gender = 'homme' | 'femme' | 'mixte';

export type Concentration =
  | 'Eau de Toilette'
  | 'Eau de Parfum'
  | 'Extrait de Parfum'
  | 'Elixir'
  | 'Parfum';

export type VariantType =
  | 'Flacon Boîte Scellée'
  | 'Tester Original Boîte Blanche'
  | 'Décant Flacon Verre'
  | 'Coffret Collector';

export interface OlfactoryPyramid {
  top: string;   // Notes de tête
  heart: string; // Notes de cœur
  base: string;  // Notes de fond
}

export interface ProductVariant {
  id: number | string;
  product_id?: string;
  volume_ml: number;
  type: VariantType | string;
  price: number; // in DZD
  old_price?: number | null;
  cost_price?: number | null; // Purchase cost for admin profit metrics
  stock_quantity: number;
  sku?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  slug: string;
  gender: Gender;
  concentration: Concentration;
  description: string;
  olfactory_pyramid: OlfactoryPyramid;
  images: string[];
  in_stock: boolean;
  is_featured: boolean;
  is_new_arrival: boolean;
  rating?: number;
  reviews_count?: number;
  variants: ProductVariant[];
  created_at?: string;
  updated_at?: string;
}

export interface CartItem {
  product_id: string;
  name: string;
  brand: string;
  slug: string;
  image: string;
  volume_ml: number;
  type: string;
  price: number;
  quantity: number;
  variant_id: number | string;
}

export type OrderStatus =
  | 'nouveau'
  | 'confirme_tel'
  | 'en_preparation'
  | 'expedie'
  | 'livre'
  | 'annule'
  | 'retour';

export type DeliveryType = 'domicile' | 'stopdesk';

export interface OrderItem {
  product_id: string;
  name: string;
  brand: string;
  volume_ml: number;
  type: string;
  price: number;
  quantity: number;
  image: string;
  variant_id?: number | string;
}

export interface Order {
  id: number | string;
  tracking_code: string; // e.g. RED-8421
  customer_name: string;
  customer_phone: string;
  customer_phone_alt?: string;
  wilaya_code: string;
  wilaya_name: string;
  commune: string;
  delivery_type: DeliveryType;
  shipping_cost: number;
  items: OrderItem[];
  subtotal: number;
  total_amount: number;
  order_notes?: string;
  status: OrderStatus;
  admin_private_notes?: string;
  created_at: string;
  updated_at?: string;
}

export interface Wilaya {
  code: string;
  name: string;
  ar_name: string;
  zone: 1 | 2 | 3 | 4 | 5;
  home_price: number; // Frais livraison à domicile (DZD)
  stopdesk_price: number; // Frais livraison Stopdesk / Bureau (DZD)
  estimated_days: string;
  communes: string[];
}

export interface FilterState {
  search: string;
  brand: string;
  gender: string;
  concentration: string;
  volume: number | null;
  minPrice: number;
  maxPrice: number;
  onlyInStock: boolean;
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest';
}

export interface StoreSettings {
  announcement_bar: {
    text: string;
    enabled: boolean;
  };
  contact_info: {
    phone: string;
    whatsapp: string;
    instagram: string;
    address: string;
  };
  admin_pin: {
    pin: string;
  };
}

