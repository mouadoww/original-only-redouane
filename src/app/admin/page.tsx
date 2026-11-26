'use client';

import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Package, 
  Settings, 
  LogOut, 
  Plus, 
  Sparkles, 
  ShieldCheck,
  Truck,
  Download,
  PhoneCall,
  Save,
  CheckCircle2
} from 'lucide-react';
import { AdminAuthModal } from '@/components/admin/AdminAuthModal';
import { AdminKPIs } from '@/components/admin/AdminKPIs';
import { AdminSalesCharts } from '@/components/admin/AdminSalesCharts';
import { AdminProductsTable } from '@/components/admin/AdminProductsTable';
import { AdminOrdersBoard } from '@/components/admin/AdminOrdersBoard';
import { AdminProductModal } from '@/components/admin/AdminProductModal';
import { AdminOrderDetailModal } from '@/components/admin/AdminOrderDetailModal';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { SEED_ORDERS, getOrders, getProducts, saveProduct, deleteProduct, updateOrderStatus, getStoreSettings, saveStoreSettings, fetchStoreSettingsFromSupabase } from '@/lib/store-data';
import { Order, Product, OrderStatus, StoreSettings } from '@/types';
import { ALGERIA_WILAYAS } from '@/data/wilayas';
import { formatDZD } from '@/lib/utils';
import Link from 'next/link';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'products' | 'settings'>('overview');

  // Data states
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [settings, setSettings] = useState<StoreSettings>(getStoreSettings());

  // Modals state
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [settingsSavedToast, setSettingsSavedToast] = useState(false);

  // Check auth on mount
  useEffect(() => {
    const isAuthed = localStorage.getItem('oor_admin_authed') === 'true';
    if (isAuthed) {
      setIsAuthenticated(true);
    }

    // Load data
    getOrders().then(setOrders);
    getProducts().then(setProducts);
    fetchStoreSettingsFromSupabase().then(setSettings);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('oor_admin_authed');
    sessionStorage.removeItem('oor_admin_authed');
    setIsAuthenticated(false);
  };

  // Product CRUD
  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setProductModalOpen(true);
  };

  const handleOpenEditProduct = (p: Product) => {
    setEditingProduct(p);
    setProductModalOpen(true);
  };

  const handleSaveProduct = async (prod: Product) => {
    const saved = await saveProduct(prod);
    const updated = await getProducts();
    setProducts(updated);
    setProductModalOpen(false);
  };

  const handleDeleteProduct = async (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce parfum du catalogue ?')) {
      await deleteProduct(id);
      const updated = await getProducts();
      setProducts(updated);
    }
  };

  const handleToggleStock = async (p: Product) => {
    const updated = { ...p, in_stock: !p.in_stock };
    await saveProduct(updated);
    setProducts((prev) => prev.map((item) => (item.id === p.id ? updated : item)));
  };

  const handleToggleFeatured = async (p: Product) => {
    const updated = { ...p, is_featured: !p.is_featured };
    await saveProduct(updated);
    setProducts((prev) => prev.map((item) => (item.id === p.id ? updated : item)));
  };

  // Order status update
  const handleOrderStatusChange = async (
    orderId: string | number,
    status: OrderStatus,
    privateNotes?: string
  ) => {
    await updateOrderStatus(orderId, status, privateNotes);
    const refreshed = await getOrders();
    setOrders(refreshed);
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder(refreshed.find((o) => o.id === orderId) || null);
    }
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    saveStoreSettings(settings);
    setSettingsSavedToast(true);
    setTimeout(() => setSettingsSavedToast(false), 3000);
  };

  if (!isAuthenticated) {
    return <AdminAuthModal onSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="bg-[#080808] min-h-screen text-[#F8F8F8] pb-16">
      {/* ================= ADMIN TOP NAVIGATION BAR ================= */}
      <div className="bg-[#0D0D0D] border-b border-[#D4AF37]/25 sticky top-0 z-30 px-4 sm:px-6 lg:px-8 py-3.5 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 group">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-serif font-bold text-white text-base tracking-widest uppercase">
                ORIGINAL ONLY REDOUANE
              </span>
            </Link>
            <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 font-semibold">
              Cockpit Gestionnaire
            </span>
          </div>

          {/* TAB BUTTONS */}
          <div className="flex items-center gap-1.5 bg-[#141414] p-1 rounded-xl border border-white/10 overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'overview'
                  ? 'bg-[#D4AF37] text-black shadow-md'
                  : 'text-[#9A9A9A] hover:text-white'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Vue Globale</span>
            </button>

            <button
              onClick={() => setActiveTab('orders')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'orders'
                  ? 'bg-[#D4AF37] text-black shadow-md'
                  : 'text-[#9A9A9A] hover:text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Commandes ({orders.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'products'
                  ? 'bg-[#D4AF37] text-black shadow-md'
                  : 'text-[#9A9A9A] hover:text-white'
              }`}
            >
              <Package className="w-3.5 h-3.5" />
              <span>Produits ({products.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'settings'
                  ? 'bg-[#D4AF37] text-black shadow-md'
                  : 'text-[#9A9A9A] hover:text-white'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Paramètres</span>
            </button>
          </div>

          {/* LOGOUT & STORE VIEW */}
          <div className="flex items-center gap-2 justify-end">
            <Link
              href="/"
              target="_blank"
              className="text-xs text-[#9A9A9A] hover:text-[#D4AF37] px-2.5 py-1.5 rounded-lg hover:bg-white/5 transition-colors"
            >
              Voir la Boutique &rarr;
            </Link>

            <button
              onClick={handleLogout}
              className="p-1.5 text-white/50 hover:text-red-400 rounded-lg hover:bg-white/5 transition-colors"
              title="Verrouiller la session"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ================= MAIN CONTENT BODY ================= */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* TAB 1: OVERVIEW & ANALYTICS */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* KPI METRICS */}
            <AdminKPIs orders={orders} products={products} />

            {/* CHARTS */}
            <AdminSalesCharts orders={orders} />

            {/* RECENT ORDERS SHORTLIST */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-white">
                  Dernières Commandes Clients
                </h3>
                <button
                  onClick={() => setActiveTab('orders')}
                  className="text-xs text-[#D4AF37] hover:underline"
                >
                  Voir toutes les commandes &rarr;
                </button>
              </div>
              <AdminOrdersBoard
                orders={orders.slice(0, 5)}
                onSelectOrder={(o) => setSelectedOrder(o)}
                onQuickStatusChange={(id, st) => handleOrderStatusChange(id, st)}
              />
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS MANAGEMENT BOARD */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <AdminOrdersBoard
              orders={orders}
              onSelectOrder={(o) => setSelectedOrder(o)}
              onQuickStatusChange={(id, st) => handleOrderStatusChange(id, st)}
            />
          </div>
        )}

        {/* TAB 3: PRODUCTS & STOCKS CRUD */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            <AdminProductsTable
              products={products}
              onAddProduct={handleOpenAddProduct}
              onEditProduct={handleOpenEditProduct}
              onDeleteProduct={handleDeleteProduct}
              onToggleStock={handleToggleStock}
              onToggleFeatured={handleToggleFeatured}
            />
          </div>
        )}

        {/* TAB 4: STORE SETTINGS & WILAYAS */}
        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <form onSubmit={handleSaveSettings} className="lg:col-span-2 space-y-6 bg-[#111111] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-xl">
              <div>
                <h3 className="font-serif text-xl font-bold text-white">
                  Paramètres de la Boutique &amp; Coordonnées
                </h3>
                <p className="text-xs text-[#9A9A9A] mt-1">
                  Mettez à jour le bandeau supérieur d&apos;annonce, les numéros WhatsApp et la politique de livraison.
                </p>
              </div>

              {settingsSavedToast && (
                <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-xl text-emerald-200 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Modifications sauvegardées avec succès !</span>
                </div>
              )}

              {/* BANNER TEXT */}
              <div>
                <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5">
                  Texte du Bandeau Défilant Supérieur
                </label>
                <input
                  type="text"
                  value={settings.announcement_bar.text}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      announcement_bar: { ...settings.announcement_bar, text: e.target.value },
                    })
                  }
                  className="w-full bg-[#181818] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              {/* PHONE & WHATSAPP */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[#9A9A9A] uppercase tracking-wider block mb-1.5">
                    Numéro Téléphone Boutique
                  </label>
                  <input
                    type="text"
                    value={settings.contact_info.phone}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        contact_info: { ...settings.contact_info, phone: e.target.value },
                      })
                    }
                    className="w-full bg-[#181818] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs text-[#9A9A9A] uppercase tracking-wider block mb-1.5">
                    Numéro WhatsApp Suivi Client (Format 213...)
                  </label>
                  <input
                    type="text"
                    value={settings.contact_info.whatsapp}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        contact_info: { ...settings.contact_info, whatsapp: e.target.value },
                      })
                    }
                    className="w-full bg-[#181818] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* ADDRESS */}
              <div>
                <label className="text-xs text-[#9A9A9A] uppercase tracking-wider block mb-1.5">
                  Adresse de la Boutique Physique à Alger
                </label>
                <input
                  type="text"
                  value={settings.contact_info.address}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      contact_info: { ...settings.contact_info, address: e.target.value },
                    })
                  }
                  className="w-full bg-[#181818] border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="gold-button py-3 px-6 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-2 shadow-lg"
                >
                  <Save className="w-4 h-4" />
                  <span>Enregistrer les Paramètres</span>
                </button>
              </div>
            </form>

            {/* WILAYAS DELIVERY OVERVIEW */}
            <div className="bg-[#111111] p-6 rounded-2xl border border-white/10 shadow-xl space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-1">
                  <Truck className="w-4 h-4" />
                  <span>58 Wilayas d&apos;Algérie</span>
                </div>
                <h4 className="font-serif text-base font-bold text-white">
                  Grille Tarifaire de Livraison
                </h4>
                <p className="text-[11px] text-[#9A9A9A]">
                  Tarification standard appliquée automatiquement lors de la commande COD.
                </p>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                {ALGERIA_WILAYAS.map((w) => (
                  <div
                    key={w.code}
                    className="p-2.5 bg-[#161616] rounded-lg border border-white/5 flex justify-between items-center text-xs"
                  >
                    <div>
                      <span className="font-bold text-white block">
                        {w.code} - {w.name} ({w.ar_name})
                      </span>
                      <span className="text-[10px] text-[#9A9A9A]">
                        Zone {w.zone} &middot; {w.estimated_days}
                      </span>
                    </div>

                    <div className="text-right font-mono">
                      <span className="text-[#F3E5AB] block font-semibold">
                        {formatDZD(w.home_price)}
                      </span>
                      <span className="text-[10px] text-[#9A9A9A]">
                        Stop: {formatDZD(w.stopdesk_price)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* PRODUCT INJECTION & EDIT MODAL */}
      {productModalOpen && (
        <AdminProductModal
          product={editingProduct}
          onClose={() => setProductModalOpen(false)}
          onSave={handleSaveProduct}
        />
      )}

      {/* ORDER DETAIL & BON DE LIVRAISON MODAL */}
      {selectedOrder && (
        <AdminOrderDetailModal
          order={selectedOrder}
          onClose={() => setSelectedOrder(null)}
          onStatusChange={handleOrderStatusChange}
        />
      )}
    </div>
  );
}

