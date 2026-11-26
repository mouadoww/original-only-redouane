import { Order, Product, StoreSettings } from '@/types';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { supabase, isSupabaseConfigured } from './supabase';

const PRODUCTS_STORAGE_KEY = 'oor_products_v1';
const ORDERS_STORAGE_KEY = 'oor_orders_v1';
const SETTINGS_STORAGE_KEY = 'oor_settings_v1';

// Sample seed orders for standalone/local mode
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
        .select('*, variants:product_variants(*)')
        .order('created_at', { ascending: false });

      if (!error && dbProducts && dbProducts.length > 0) {
        return dbProducts.map((p: any) => ({
          ...p,
          rating: Number(p.rating || 4.9),
          variants: (p.variants || []).map((v: any) => ({
            ...v,
            price: Number(v.price),
            old_price: v.old_price ? Number(v.old_price) : null,
            cost_price: v.cost_price ? Number(v.cost_price) : null,
          })),
        }));
      }
    } catch (e) {
      console.warn('Supabase fetch failed, falling back to local store:', e);
    }
  }

  return getFromStorage<Product[]>(PRODUCTS_STORAGE_KEY, SEED_PRODUCTS);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*, variants:product_variants(*)')
        .eq('slug', slug)
        .maybeSingle();

      if (!error && data) {
        return {
          ...data,
          rating: Number(data.rating || 4.9),
          variants: (data.variants || []).map((v: any) => ({
            ...v,
            price: Number(v.price),
            old_price: v.old_price ? Number(v.old_price) : null,
            cost_price: v.cost_price ? Number(v.cost_price) : null,
          })),
        };
      }
    } catch (e) {
      console.warn('Supabase product slug fetch fallback:', e);
    }
  }

  const products = await getProducts();
  return products.find((p) => p.slug === slug) || null;
}

export async function saveProduct(product: Product): Promise<Product> {
  const productId = product.id || `prod-${Date.now()}`;
  const normalizedProduct: Product = {
    ...product,
    id: productId,
    updated_at: new Date().toISOString(),
  };

  const products = await getProducts();
  const existingIdx = products.findIndex((p) => p.id === productId);

  let updatedProducts: Product[];
  if (existingIdx >= 0) {
    updatedProducts = [...products];
    updatedProducts[existingIdx] = normalizedProduct;
  } else {
    updatedProducts = [
      { ...normalizedProduct, created_at: new Date().toISOString() },
      ...products,
    ];
  }

  setToStorage(PRODUCTS_STORAGE_KEY, updatedProducts);

  if (isSupabaseConfigured && supabase) {
    try {
      const { variants, ...prodWithoutVariants } = normalizedProduct;
      const { error: prodError } = await supabase
        .from('products')
        .upsert(prodWithoutVariants);

      if (prodError) {
        console.error('Supabase product upsert error:', prodError);
      } else if (variants && variants.length > 0) {
        // Replace variants cleanly so deletions/edits stay synced
        await supabase.from('product_variants').delete().eq('product_id', productId);
        const variantsPayload = variants.map((v, idx) => ({
          product_id: productId,
          volume_ml: v.volume_ml,
          type: v.type,
          price: v.price,
          old_price: v.old_price ?? null,
          cost_price: v.cost_price ?? null,
          stock_quantity: v.stock_quantity,
          sku: v.sku || `${productId.slice(0, 8)}-${v.volume_ml}-${idx + 1}`.toUpperCase(),
        }));
        const { error: varError } = await supabase
          .from('product_variants')
          .insert(variantsPayload);
        if (varError) console.error('Supabase variants insert error:', varError);
      }
    } catch (e) {
      console.error('Error saving to Supabase:', e);
    }
  }

  return normalizedProduct;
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

      if (!error && data) {
        return data.map((o: any) => ({
          ...o,
          shipping_cost: Number(o.shipping_cost),
          subtotal: Number(o.subtotal),
          total_amount: Number(o.total_amount),
        }));
      }
    } catch (e) {
      console.warn('Supabase orders fetch fallback:', e);
    }
  }

  return getFromStorage<Order[]>(ORDERS_STORAGE_KEY, SEED_ORDERS);
}

export async function getOrderByTracking(code: string): Promise<Order | null> {
  const cleanCode = code.trim().toUpperCase();

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .ilike('tracking_code', cleanCode)
        .maybeSingle();

      if (!error && data) {
        return {
          ...data,
          shipping_cost: Number(data.shipping_cost),
          subtotal: Number(data.subtotal),
          total_amount: Number(data.total_amount),
        };
      }
    } catch (e) {
      console.warn('Supabase tracking lookup fallback:', e);
    }
  }

  const orders = await getOrders();
  return orders.find((o) => o.tracking_code.toUpperCase() === cleanCode) || null;
}

export async function createOrder(orderData: Omit<Order, 'id' | 'created_at'>): Promise<Order> {
  let savedOrder: Order = {
    ...orderData,
    id: Date.now(),
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('orders')
        .insert([orderData])
        .select()
        .single();

      if (!error && data) {
        savedOrder = {
          ...data,
          shipping_cost: Number(data.shipping_cost),
          subtotal: Number(data.subtotal),
          total_amount: Number(data.total_amount),
        };
      } else if (error) {
        console.error('Supabase order insert error:', error);
      }
    } catch (e) {
      console.error('Supabase order creation error:', e);
    }
  }

  const existingOrders = getFromStorage<Order[]>(ORDERS_STORAGE_KEY, SEED_ORDERS);
  setToStorage(ORDERS_STORAGE_KEY, [savedOrder, ...existingOrders]);

  return savedOrder;
}

export async function updateOrderStatus(
  orderId: number | string,
  newStatus: Order['status'],
  privateNotes?: string
): Promise<boolean> {
  const orders = getFromStorage<Order[]>(ORDERS_STORAGE_KEY, SEED_ORDERS);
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
      const updates: Record<string, any> = {
        status: newStatus,
        updated_at: new Date().toISOString(),
      };
      if (privateNotes !== undefined) updates.admin_private_notes = privateNotes;
      const { error } = await supabase.from('orders').update(updates).eq('id', orderId);
      if (error) console.error('Supabase update status error:', error);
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
    text: 'LIVRAISON GRATUITE SUR ALGER DÈS 30 000 DZD • 100% PARFUMS ORIGINAUX CERTIFIÉS • PAIEMENT À LA LIVRAISON',
    enabled: true,
  },
  contact_info: {
    phone: '+213 555 12 34 56',
    whatsapp: '213555123456',
    instagram: '@original.only.redouane',
    address: 'Boutique N°14, Centre Commercial El Qods, Chéraga, Alger',
  },
  admin_pin: {
    pin: 'redouane2025',
  },
};

export function getStoreSettings(): StoreSettings {
  return getFromStorage<StoreSettings>(SETTINGS_STORAGE_KEY, DEFAULT_SETTINGS);
}

export async function fetchStoreSettingsFromSupabase(): Promise<StoreSettings> {
  const local = getStoreSettings();
  if (!isSupabaseConfigured || !supabase) return local;

  try {
    const { data, error } = await supabase.from('store_settings').select('*');
    if (!error && data && data.length > 0) {
      const merged = { ...local };
      for (const row of data) {
        if (row.key === 'announcement_bar') merged.announcement_bar = row.value;
        if (row.key === 'contact_info') merged.contact_info = row.value;
        if (row.key === 'admin_pin') merged.admin_pin = row.value;
      }
      setToStorage(SETTINGS_STORAGE_KEY, merged);
      return merged;
    }
  } catch (e) {
    console.warn('Supabase settings fetch fallback:', e);
  }
  return local;
}

export async function saveStoreSettings(settings: StoreSettings): Promise<void> {
  setToStorage(SETTINGS_STORAGE_KEY, settings);

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('store_settings').upsert([
        { key: 'announcement_bar', value: settings.announcement_bar },
        { key: 'contact_info', value: settings.contact_info },
        { key: 'admin_pin', value: settings.admin_pin },
      ]);
    } catch (e) {
      console.error('Supabase settings save error:', e);
    }
  }
}
