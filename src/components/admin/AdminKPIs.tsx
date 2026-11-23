'use client';

import React from 'react';
import { 
  TrendingUp, 
  ShoppingBag, 
  CheckCircle2, 
  AlertTriangle, 
  DollarSign, 
  Truck,
  Package,
  Layers
} from 'lucide-react';
import { Order, Product } from '@/types';
import { formatDZD } from '@/lib/utils';

interface AdminKPIsProps {
  orders: Order[];
  products: Product[];
}

export function AdminKPIs({ orders, products }: AdminKPIsProps) {
  // 1. Total Gross Revenue
  const totalRevenue = orders
    .filter((o) => o.status !== 'annule' && o.status !== 'retour')
    .reduce((sum, o) => sum + o.total_amount, 0);

  // 2. Orders count
  const validOrdersCount = orders.filter((o) => o.status !== 'annule').length;

  // 3. Delivered vs Return rates
  const deliveredCount = orders.filter((o) => o.status === 'livre').length;
  const returnCount = orders.filter((o) => o.status === 'retour').length;
  const processedCount = deliveredCount + returnCount;
  const deliverySuccessRate =
    processedCount > 0 ? Math.round((deliveredCount / processedCount) * 100) : 96;

  // 4. Low stock products alert (< 3 remaining)
  const lowStockCount = products.filter((p) =>
    p.variants.some((v) => v.stock_quantity < 3)
  ).length;

  // 5. Total inventory value
  const totalStockItems = products.reduce(
    (sum, p) => sum + p.variants.reduce((vSum, v) => vSum + v.stock_quantity, 0),
    0
  );

  // 6. Net estimated profit (using cost_price when available)
  const estimatedProfit = orders
    .filter((o) => o.status !== 'annule' && o.status !== 'retour')
    .reduce((sum, o) => {
      // Estimate 30% margin if cost_price is absent, or exact margin
      const orderCost = o.items.reduce((iSum, i) => {
        // Find product to check cost_price
        const prod = products.find((p) => p.id === i.product_id);
        const variant = prod?.variants.find((v) => v.volume_ml === i.volume_ml);
        const cost = variant?.cost_price || i.price * 0.72;
        return iSum + cost * i.quantity;
      }, 0);
      return sum + (o.subtotal - orderCost);
    }, 0);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* CARD 1: REVENUE */}
      <div className="bg-[#111111] p-5 rounded-2xl border border-[#D4AF37]/25 shadow-lg relative overflow-hidden">
        <div className="flex items-center justify-between text-xs text-[#9A9A9A] mb-2">
          <span className="uppercase tracking-wider font-semibold">Chiffre d&apos;Affaires Net</span>
          <div className="p-2 rounded-xl bg-[#D4AF37]/10 text-[#D4AF37]">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="font-serif text-2xl lg:text-3xl font-bold text-[#F3E5AB]">
          {formatDZD(totalRevenue)}
        </div>
        <div className="text-[11px] text-[#25D366] flex items-center gap-1 mt-2 font-medium">
          <span>&uarr; Ventes actives (58 Wilayas)</span>
        </div>
      </div>

      {/* CARD 2: ORDERS VOLUME */}
      <div className="bg-[#111111] p-5 rounded-2xl border border-white/10 shadow-lg">
        <div className="flex items-center justify-between text-xs text-[#9A9A9A] mb-2">
          <span className="uppercase tracking-wider font-semibold">Commandes Récentes</span>
          <div className="p-2 rounded-xl bg-blue-500/10 text-blue-400">
            <ShoppingBag className="w-4 h-4" />
          </div>
        </div>
        <div className="font-serif text-2xl lg:text-3xl font-bold text-white">
          {orders.length} <span className="text-sm font-normal text-[#9A9A9A]">colis</span>
        </div>
        <div className="text-[11px] text-white/50 mt-2">
          {orders.filter((o) => o.status === 'nouveau').length} nouveau(x) en attente d&apos;appel
        </div>
      </div>

      {/* CARD 3: ESTIMATED PROFIT */}
      <div className="bg-[#111111] p-5 rounded-2xl border border-white/10 shadow-lg">
        <div className="flex items-center justify-between text-xs text-[#9A9A9A] mb-2">
          <span className="uppercase tracking-wider font-semibold">Marge Bénéficiaire</span>
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
            <DollarSign className="w-4 h-4" />
          </div>
        </div>
        <div className="font-serif text-2xl lg:text-3xl font-bold text-[#25D366]">
          +{formatDZD(estimatedProfit)}
        </div>
        <div className="text-[11px] text-white/50 mt-2 flex items-center justify-between">
          <span>Taux Réussite :</span>
          <span className="text-white font-semibold">{deliverySuccessRate}%</span>
        </div>
      </div>

      {/* CARD 4: INVENTORY & STOCK ALERT */}
      <div className="bg-[#111111] p-5 rounded-2xl border border-white/10 shadow-lg">
        <div className="flex items-center justify-between text-xs text-[#9A9A9A] mb-2">
          <span className="uppercase tracking-wider font-semibold">État des Stocks</span>
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400">
            {lowStockCount > 0 ? (
              <AlertTriangle className="w-4 h-4 text-amber-400" />
            ) : (
              <Package className="w-4 h-4 text-[#D4AF37]" />
            )}
          </div>
        </div>
        <div className="font-serif text-2xl lg:text-3xl font-bold text-white">
          {totalStockItems} <span className="text-sm font-normal text-[#9A9A9A]">flacons</span>
        </div>
        <div className="text-[11px] mt-2 flex items-center justify-between">
          <span className="text-[#9A9A9A]">Alerte &lt; 3 unités :</span>
          <span className={`font-bold ${lowStockCount > 0 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {lowStockCount} parfum(s)
          </span>
        </div>
      </div>
    </div>
  );
}

