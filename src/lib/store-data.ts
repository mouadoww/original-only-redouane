import { Order, Product, ProductVariant, StoreSettings } from '@/types';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { supabase, isSupabaseConfigured } from './supabase';

const PRODUCTS_STORAGE_KEY = 'oor_products_v1';
const ORDERS_STORAGE_KEY = 'oor_orders_v1';
const SETTINGS_STORAGE_KEY = 'oor_settings_v1';

// Sample seed orders to populate the admin dashboard with realistic metrics immediately
export const SEED_ORDERS: Order[] = [
  {
    id: 1001,
    tracking_code: 'RED-8419',
    customer_name: 'Karim Boukhalfa',
    customer_phone: '0550123456',
    wilaya_code: '16',
    wilaya_name: 'Alger',
    commune: 'Hydra',
    delivery_type: 'domicile',
    shipping_cost: 450,
    items: [
      {
        product_id: 'prod-xerjoff-naxos',
        name: 'XJ 1861 Naxos',
        brand: 'Xerjoff',
        volume_ml: 100,
        type: 'Flacon Boîte Scellée',
        price: 36000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop',
      },
    ],
    subtotal: 36000,
    total_amount: 36450,
    status: 'confirme_tel',
    order_notes: 'Appeler avant 14h pour livraison bureau',
    admin_private_notes: 'Client VIP vérifié par téléphone.',
    created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: 1002,
    tracking_code: 'RED-7922',
    customer_name: 'Amina Mansouri',
    customer_phone: '0661987654',
    customer_phone_alt: '0770112233',
    wilaya_code: '31',
    wilaya_name: 'Oran',
    commune: 'Bir El Djir',
    delivery_type: 'domicile',
    shipping_cost: 650,
    items: [
      {
        product_id: 'prod-mfk-baccarat-rouge-540',
        name: 'Baccarat Rouge 540',
        brand: 'Maison Francis Kurkdjian',
        volume_ml: 70,
        type: 'Flacon Boîte Scellée',
        price: 58000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=1000&auto=format&fit=crop',
      },
      {
        product_id: 'prod-kilian-angels-share',
        name: "Angels' Share",
        brand: 'Kilian',
        volume_ml: 10,
        type: 'Décant Flacon Verre',
        price: 7200,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop',
      },
    ],
    subtotal: 65200,
    total_amount: 65850,
    status: 'en_preparation',
    admin_private_notes: 'Ajouter échantillon découverte offert.',
    created_at: new Date(Date.now() - 3600000 * 18).toISOString(),
  },
  {
    id: 1003,
    tracking_code: 'RED-6310',
    customer_name: 'Yacine Belkacem',
    customer_phone: '0772345678',
    wilaya_code: '25',
    wilaya_name: 'Constantine',
    commune: 'El Khroub',
    delivery_type: 'stopdesk',
    shipping_cost: 450,
    items: [
      {
        product_id: 'prod-creed-aventus',
        name: 'Aventus',
        brand: 'Creed',
        volume_ml: 100,
        type: 'Flacon Boîte Scellée',
        price: 54000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop',
      },
    ],
    subtotal: 54000,
    total_amount: 54450,
    status: 'expedie',
    admin_private_notes: 'Bordereau Yalidine YAL-892182 généré',
    created_at: new Date(Date.now() - 3600000 * 48).toISOString(),
  },
  {
    id: 1004,
    tracking_code: 'RED-5108',
    customer_name: 'Sofiane Dahmani',
    customer_phone: '0560778899',
    wilaya_code: '19',
    wilaya_name: 'Sétif',
    commune: 'El Eulma',
    delivery_type: 'domicile',
    shipping_cost: 700,
    items: [
      {
        product_id: 'prod-dior-sauvage-elixir',
        name: 'Sauvage Elixir',
        brand: 'Dior',
        volume_ml: 100,
        type: 'Flacon Boîte Scellée',
        price: 32000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop',
      },
    ],
    subtotal: 32000,
    total_amount: 32700,
    status: 'livre',
    admin_private_notes: 'Livré avec succès et fonds encaissés.',
    created_at: new Date(Date.now() - 3600000 * 96).toISOString(),
  },
  {
    id: 1005,
    tracking_code: 'RED-9234',
    customer_name: 'Mehdi Khelifi',
    customer_phone: '0555889900',
    wilaya_code: '09',
    wilaya_name: 'Blida',
    commune: 'Boufarik',
    delivery_type: 'domicile',
    shipping_cost: 500,
    items: [
      {
        product_id: 'prod-tom-ford-tobacco-vanille',
        name: 'Tobacco Vanille',
        brand: 'Tom Ford',
        volume_ml: 50,
        type: 'Flacon Boîte Scellée',
        price: 33000,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop',
      },
    ],
    subtotal: 33000,
    total_amount: 33500,
    status: 'nouveau',
    order_notes: 'Urgent svp avant le weekend',
    created_at: new Date(Date.now() - 3600000 * 1).toISOString(),
  },
];

// Helper to access LocalStorage safely on client
function getFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setToStorage<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Storage write error', e);
  }
}

// ------------------------------------------------------------------------------
// PRODUCTS API
// ------------------------------------------------------------------------------
export async function getProducts(): Promise<Product[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: dbProducts, error } = await supabase
        .from('products')
        .select('*, variants:product_variants(*)');
      if (!error && dbProducts && dbProducts.length > 0) {
        return dbProducts;
      }
    } catch (e) {
      console.warn('Supabase fetch failed, falling back to local store:', e);
    }
  }

  return getFromStorage<Product[]>(PRODUCTS_STORAGE_KEY, SEED_PRODUCTS);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) || null;
}

export async function saveProduct(product: Product): Promise<Product> {
  const products = await getProducts();
  const existingIdx = products.findIndex((p) => p.id === product.id);

  let updatedProducts: Product[];
  if (existingIdx >= 0) {
    updatedProducts = [...products];
    updatedProducts[existingIdx] = {
      ...product,
      updated_at: new Date().toISOString(),
    };
  } else {
    updatedProducts = [
      {
        ...product,
        id: product.id || `prod-${Date.now()}`,
        created_at: new Date().toISOString(),
      },
      ...products,
    ];
  }

  setToStorage(PRODUCTS_STORAGE_KEY, updatedProducts);

  if (isSupabaseConfigured && supabase) {
    try {
      const { variants, ...prodWithoutVariants } = product;
      await supabase.from('products').upsert(prodWithoutVariants);
      if (variants && variants.length > 0) {
        await supabase.from('product_variants').upsert(
          variants.map((v) => ({ ...v, product_id: product.id }))
        );
      }
    } catch (e) {
      console.error('Error saving to Supabase:', e);
    }
  }

  return product;
}

export async function deleteProduct(productId: string): Promise<boolean> {
  const products = await getProducts();
  const filtered = products.filter((p) => p.id !== productId);
  setToStorage(PRODUCTS_STORAGE_KEY, filtered);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('products').delete().eq('id', productId);
    } catch (e) {
      console.error('Error deleting from Supabase:', e);
    }
  }

  return true;
}

// ------------------------------------------------------------------------------
// ORDERS API
// ------------------------------------------------------------------------------
export async function getOrders(): Promise<Order[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (e) {
      console.warn('Supabase orders fetch fallback:', e);
    }
  }

  return getFromStorage<Order[]>(ORDERS_STORAGE_KEY, SEED_ORDERS);
}

export async function getOrderByTracking(code: string): Promise<Order | null> {
  const orders = await getOrders();
  const cleanCode = code.trim().toUpperCase();
  return orders.find((o) => o.tracking_code.toUpperCase() === cleanCode) || null;
}

export async function createOrder(orderData: Omit<Order, 'id' | 'created_at'>): Promise<Order> {
  const newOrder: Order = {
    ...orderData,
    id: Date.now(),
    created_at: new Date().toISOString(),
  };

  const existingOrders = await getOrders();
  const updatedOrders = [newOrder, ...existingOrders];
  setToStorage(ORDERS_STORAGE_KEY, updatedOrders);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('orders').insert([newOrder]);
    } catch (e) {
      console.error('Supabase order creation error:', e);
    }
  }

  return newOrder;
}

export async function updateOrderStatus(
  orderId: number | string,
  newStatus: Order['status'],
  privateNotes?: string
): Promise<boolean> {
  const orders = await getOrders();
  const updated = orders.map((o) => {
    if (String(o.id) === String(orderId) || o.tracking_code === String(orderId)) {
      return {
        ...o,
        status: newStatus,
        admin_private_notes: privateNotes !== undefined ? privateNotes : o.admin_private_notes,
        updated_at: new Date().toISOString(),
      };
    }
    return o;
  });

  setToStorage(ORDERS_STORAGE_KEY, updated);

  if (isSupabaseConfigured && supabase) {
    try {
      const updates: any = { status: newStatus, updated_at: new Date().toISOString() };
      if (privateNotes !== undefined) updates.admin_private_notes = privateNotes;
      await supabase.from('orders').update(updates).eq('id', orderId);
    } catch (e) {
      console.error('Supabase update status error:', e);
    }
  }

  return true;
}

// ------------------------------------------------------------------------------
// SETTINGS API
// ------------------------------------------------------------------------------
const DEFAULT_SETTINGS: StoreSettings = {
  announcement_bar: {
    text: "✨ LIVRAISON EXPRESS 58 WILAYAS (ALGER 24H) | 100% PARFUMS ORIGINAUX CERTIFIÉS | PAIEMENT À LA LIVRAISON",
    enabled: true,
  },
  contact_info: {
    phone: "+213 555 12 34 56",
    whatsapp: "213555123456",
    instagram: "@original.only.redouane",
    address: "Boutique N°14, Centre Commercial El Qods, Chéraga, Alger",
  },
  admin_pin: {
    pin: "redouane2025",
  },
};

export function getStoreSettings(): StoreSettings {
  return getFromStorage<StoreSettings>(SETTINGS_STORAGE_KEY, DEFAULT_SETTINGS);
}

export function saveStoreSettings(settings: StoreSettings): void {
  setToStorage(SETTINGS_STORAGE_KEY, settings);
}

