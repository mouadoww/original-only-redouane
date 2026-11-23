'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Download, 
  Phone, 
  MessageSquare, 
  Eye, 
  MapPin, 
  Truck, 
  Clock, 
  CheckCircle2, 
  Filter,
  FileSpreadsheet
} from 'lucide-react';
import { Order, OrderStatus } from '@/types';
import { formatDZD, getAdminToCustomerWhatsAppUrl, generateCourierCSV } from '@/lib/utils';

interface AdminOrdersBoardProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  onQuickStatusChange: (orderId: string | number, status: OrderStatus) => void;
}

export function AdminOrdersBoard({
  orders,
  onSelectOrder,
  onQuickStatusChange,
}: AdminOrdersBoardProps) {
  const [activeTab, setActiveTab] = useState<'all' | OrderStatus>('all');
  const [search, setSearch] = useState('');
  const [wilayaFilter, setWilayaFilter] = useState('all');

  const tabs: { key: 'all' | OrderStatus; label: string; count: number }[] = [
    { key: 'all', label: 'Toutes', count: orders.length },
    { key: 'nouveau', label: 'Nouvelles', count: orders.filter((o) => o.status === 'nouveau').length },
    { key: 'confirme_tel', label: 'Confirmées Tél', count: orders.filter((o) => o.status === 'confirme_tel').length },
    { key: 'en_preparation', label: 'En Préparation', count: orders.filter((o) => o.status === 'en_preparation').length },
    { key: 'expedie', label: 'Expédiées', count: orders.filter((o) => o.status === 'expedie').length },
    { key: 'livre', label: 'Livrées', count: orders.filter((o) => o.status === 'livre').length },
    { key: 'annule', label: 'Annulées/Retours', count: orders.filter((o) => o.status === 'annule' || o.status === 'retour').length },
  ];

  const filteredOrders = orders.filter((o) => {
    if (activeTab !== 'all') {
      if (activeTab === 'annule') {
        if (o.status !== 'annule' && o.status !== 'retour') return false;
      } else if (o.status !== activeTab) {
        return false;
      }
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      const match =
        o.tracking_code.toLowerCase().includes(q) ||
        o.customer_name.toLowerCase().includes(q) ||
        o.customer_phone.includes(q) ||
        o.wilaya_name.toLowerCase().includes(q) ||
        o.commune.toLowerCase().includes(q);
      if (!match) return false;
    }

    if (wilayaFilter !== 'all' && o.wilaya_name !== wilayaFilter) {
      return false;
    }

    return true;
  });

  const handleExportCSV = (courier: string = 'yalidine') => {
    const csvContent = generateCourierCSV(filteredOrders, courier);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `commandes_${courier}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'nouveau':
        return <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/30 text-[10px] font-semibold">Nouvelle</span>;
      case 'confirme_tel':
        return <span className="px-2.5 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/30 text-[10px] font-semibold">Confirmée Tél</span>;
      case 'en_preparation':
        return <span className="px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-400 border border-purple-500/30 text-[10px] font-semibold">En Préparation</span>;
      case 'expedie':
        return <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 text-[10px] font-semibold">Expédiée</span>;
      case 'livre':
        return <span className="px-2.5 py-0.5 rounded-full bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30 text-[10px] font-semibold">Livrée</span>;
      case 'annule':
        return <span className="px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/30 text-[10px] font-semibold">Annulée</span>;
      case 'retour':
        return <span className="px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/30 text-[10px] font-semibold">Retour</span>;
    }
  };

  return (
    <div className="bg-[#111111] border border-white/10 rounded-2xl shadow-xl overflow-hidden space-y-4">
      {/* BOARD HEADER & TABS */}
      <div className="p-5 sm:p-6 border-b border-white/10 space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-white">
              Pipeline des Commandes ({orders.length} au total)
            </h3>
            <p className="text-xs text-[#9A9A9A] mt-0.5">
              Gestion de l&apos;acheminement, appels de confirmation et export pour transporteurs.
            </p>
          </div>

          {/* EXPORT BUTTONS */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleExportCSV('yalidine')}
              className="gold-button-outline px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
              title="Exporter fichier CSV format Yalidine Express"
            >
              <FileSpreadsheet className="w-4 h-4 text-[#D4AF37]" />
              <span>Export Yalidine</span>
            </button>

            <button
              onClick={() => handleExportCSV('standard')}
              className="bg-[#181818] hover:bg-[#222] border border-white/10 text-white/80 px-3 py-2 rounded-xl text-xs flex items-center gap-1.5"
              title="Exporter fichier CSV standard"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* STATUS PIPELINE TABS */}
        <div className="flex flex-wrap gap-1.5 border-b border-white/5 pb-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`text-xs px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-[#D4AF37] text-black font-bold shadow-md'
                    : 'bg-[#181818] text-[#9A9A9A] hover:text-white'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-black text-white' : 'bg-black/50 text-white/60'}`}>
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* SEARCH & FILTERS BAR */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:max-w-xs">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Code, nom, tél, wilaya..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#181818] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>
      </div>

      {/* ORDERS LIST */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-white/5 bg-[#161616] text-[#9A9A9A] uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4">Réf &bull; Date</th>
              <th className="py-3 px-4">Client &bull; Contact</th>
              <th className="py-3 px-4">Destination</th>
              <th className="py-3 px-4">Articles Commandés</th>
              <th className="py-3 px-4">Montant Net (COD)</th>
              <th className="py-3 px-4 text-center">Statut Actuel</th>
              <th className="py-3 px-4 text-right">Actions Rapides</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center py-10 text-[#9A9A9A] text-xs">
                  Aucune commande dans cet état.
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-white/[0.02] transition-colors">
                  {/* TRACKING & DATE */}
                  <td className="py-3.5 px-4">
                    <span className="font-mono font-bold text-[#F3E5AB] text-sm block">
                      {order.tracking_code}
                    </span>
                    <span className="text-[10px] text-[#9A9A9A] block">
                      {new Date(order.created_at).toLocaleDateString('fr-DZ')} &middot;{' '}
                      {new Date(order.created_at).toLocaleTimeString('fr-DZ', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </td>

                  {/* CUSTOMER CONTACT */}
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-white block">{order.customer_name}</span>
                    <span className="font-mono text-[11px] text-[#D4AF37] block">
                      {order.customer_phone}
                    </span>
                    {order.order_notes && (
                      <span className="text-[10px] text-amber-400/80 italic block truncate max-w-xs">
                        &quot;{order.order_notes}&quot;
                      </span>
                    )}
                  </td>

                  {/* DESTINATION */}
                  <td className="py-3.5 px-4">
                    <span className="text-white block font-medium">
                      {order.wilaya_code} - {order.wilaya_name}
                    </span>
                    <span className="text-[11px] text-[#9A9A9A] block">{order.commune}</span>
                    <span className="text-[10px] text-white/50 block">
                      {order.delivery_type === 'domicile' ? 'À Domicile' : 'Stop-Desk'}
                    </span>
                  </td>

                  {/* ITEMS */}
                  <td className="py-3.5 px-4">
                    <div className="space-y-1 max-w-xs">
                      {order.items.map((i, idx) => (
                        <div key={idx} className="text-[11px] text-white/90 truncate">
                          &bull; <strong>{i.quantity}x</strong> {i.name} ({i.volume_ml}ml)
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* TOTAL NET COD */}
                  <td className="py-3.5 px-4">
                    <span className="font-mono text-sm font-bold text-[#F3E5AB] block">
                      {formatDZD(order.total_amount)}
                    </span>
                    <span className="text-[10px] text-[#9A9A9A] block">
                      Livraison: {formatDZD(order.shipping_cost)}
                    </span>
                  </td>

                  {/* STATUS */}
                  <td className="py-3.5 px-4 text-center">
                    {getStatusBadge(order.status)}
                  </td>

                  {/* ACTIONS */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {/* 1-CLICK CALL */}
                      <a
                        href={`tel:${order.customer_phone}`}
                        className="p-1.5 rounded-lg bg-black/40 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                        title="Appeler le client"
                      >
                        <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                      </a>

                      {/* 1-CLICK WHATSAPP */}
                      <a
                        href={getAdminToCustomerWhatsAppUrl(order)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg bg-[#25D366]/15 hover:bg-[#25D366]/30 text-[#25D366] transition-colors"
                        title="Envoyer WhatsApp de confirmation"
                      >
                        <MessageSquare className="w-3.5 h-3.5 fill-current" />
                      </a>

                      {/* DETAIL / INVOICE VIEW */}
                      <button
                        onClick={() => onSelectOrder(order)}
                        className="p-1.5 rounded-lg bg-[#181818] hover:bg-[#D4AF37]/20 text-white/70 hover:text-[#D4AF37] transition-colors"
                        title="Voir détails & Imprimer bon"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

