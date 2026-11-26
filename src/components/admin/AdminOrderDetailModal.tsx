'use client';

import React, { useState, useEffect } from 'react';
import { 
  X, 
  Phone, 
  MessageSquare, 
  Printer, 
  MapPin, 
  Truck, 
  ShieldCheck, 
  Clock, 
  Save, 
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Order, OrderStatus } from '@/types';
import { formatDZD, getAdminToCustomerWhatsAppUrl } from '@/lib/utils';
import QRCode from 'qrcode';

interface AdminOrderDetailModalProps {
  order: Order | null;
  onClose: () => void;
  onStatusChange: (orderId: string | number, status: OrderStatus, privateNotes?: string) => void;
}

export function AdminOrderDetailModal({
  order,
  onClose,
  onStatusChange,
}: AdminOrderDetailModalProps) {
  const [currentStatus, setCurrentStatus] = useState<OrderStatus>(order?.status || 'nouveau');
  const [privateNotes, setPrivateNotes] = useState(order?.admin_private_notes || '');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    if (!order) return;
    setCurrentStatus(order.status);
    setPrivateNotes(order.admin_private_notes || '');
    setSavedFeedback(false);

    // Generate real QR code for tracking code
    QRCode.toDataURL(
      `https://originalonlyredouane.dz/suivi?code=${order.tracking_code}`,
      { width: 160, margin: 1, color: { dark: '#000000', light: '#ffffff' } },
      (err, url) => {
        if (!err && url) setQrDataUrl(url);
      }
    );
  }, [order]);

  if (!order) return null;

  const handleSave = () => {
    onStatusChange(order.id, currentStatus, privateNotes);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const statusOptions: { value: OrderStatus; label: string; color: string }[] = [
    { value: 'nouveau', label: 'Nouvelle (En attente confirmation)', color: 'text-amber-400' },
    { value: 'confirme_tel', label: 'Confirmée par Téléphone', color: 'text-blue-400' },
    { value: 'en_preparation', label: 'En Préparation en Boutique', color: 'text-purple-400' },
    { value: 'expedie', label: 'Expédiée avec Transporteur', color: 'text-cyan-400' },
    { value: 'livre', label: 'Livrée avec Succès (Encaissé)', color: 'text-[#25D366]' },
    { value: 'annule', label: 'Annulée par Client', color: 'text-red-400' },
    { value: 'retour', label: 'Retour Expéditeur (Échec Livraison)', color: 'text-orange-400' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 print:p-0 print:bg-white">
      <div className="w-full max-w-3xl bg-[#0D0D0D] border border-[#D4AF37]/35 rounded-2xl shadow-2xl overflow-hidden relative print:border-none print:bg-white print:text-black">
        {/* MODAL HEADER (HIDDEN ON PRINT) */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between print:hidden">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xl font-bold text-[#F3E5AB]">
                {order.tracking_code}
              </span>
              <span className="text-xs text-[#9A9A9A]">
                du {new Date(order.created_at).toLocaleDateString('fr-DZ')} à{' '}
                {new Date(order.created_at).toLocaleTimeString('fr-DZ', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <span className="text-xs text-[#D4AF37] block mt-0.5">
              Client : {order.customer_name} &middot; Wilaya de {order.wilaya_name}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 rounded-xl bg-[#161616] hover:bg-[#222] text-white flex items-center gap-1.5 text-xs font-semibold border border-white/10"
              title="Imprimer le bon de livraison"
            >
              <Printer className="w-4 h-4 text-[#D4AF37]" />
              <span className="hidden sm:inline">Imprimer Bon</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-white/60 hover:text-white rounded-full bg-black/40 hover:bg-black/80"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ================= PRINTABLE BON DE LIVRAISON (OR NORMAL VIEW) ================= */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto print:max-h-none print:p-6 print:text-black">
          {/* PRINT HEADER FOR DELIVERY COURIER */}
          <div className="hidden print:block border-b-2 border-black pb-4 text-black">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-xl font-bold font-serif uppercase tracking-widest">
                  ORIGINAL ONLY REDOUANE
                </h1>
                <p className="text-xs">Boutique N°14, Centre Commercial El Qods, Chéraga, Alger</p>
                <p className="text-xs font-semibold">Tél : +213 555 12 34 56</p>
              </div>

              {qrDataUrl && (
                <div className="text-center">
                  <img src={qrDataUrl} alt="QR Code" className="w-24 h-24 mx-auto" />
                  <span className="text-[10px] font-mono font-bold block">{order.tracking_code}</span>
                </div>
              )}
            </div>

            <div className="mt-4 p-2 bg-gray-100 rounded border border-gray-300 flex justify-between items-center text-sm font-bold">
              <span>BON DE LIVRAISON &bull; PAIEMENT EN ESPÈCES (COD)</span>
              <span>À PERCEVOIR : {formatDZD(order.total_amount)}</span>
            </div>
          </div>

          {/* 1. CUSTOMER CONTACT & 1-CLICK ACTIONS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* DESTINATAIRE */}
            <div className="p-4 bg-[#141414] rounded-xl border border-white/5 space-y-2 print:border-gray-300 print:bg-white print:text-black">
              <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-bold block print:text-black">
                Destinataire &bull; Coordonnées
              </span>
              <div className="font-serif text-base font-bold text-white print:text-black">
                {order.customer_name}
              </div>
              <div className="text-xs text-white/80 font-mono print:text-black">
                📞 {order.customer_phone}
                {order.customer_phone_alt && ` / ${order.customer_phone_alt}`}
              </div>

              {/* 1-CLICK CALL & WHATSAPP BUTTONS (HIDDEN ON PRINT) */}
              <div className="flex gap-2 pt-2 print:hidden">
                <a
                  href={`tel:${order.customer_phone}`}
                  className="flex-1 bg-[#1A1A1A] hover:bg-[#252525] border border-white/10 text-white text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Appeler</span>
                </a>

                <a
                  href={getAdminToCustomerWhatsAppUrl(order)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] hover:bg-[#20BD5A] text-black font-bold text-xs py-2 px-3 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-current" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* EXPÉDITION & ADRESSE */}
            <div className="p-4 bg-[#141414] rounded-xl border border-white/5 space-y-2 print:border-gray-300 print:bg-white print:text-black">
              <span className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-bold block print:text-black">
                Destination &bull; Mode Acheminement
              </span>
              <div className="text-sm font-bold text-[#F3E5AB] print:text-black">
                Wilaya {order.wilaya_code} - {order.wilaya_name}
              </div>
              <div className="text-xs text-white/90 print:text-black">
                Commune : <strong>{order.commune}</strong>
              </div>
              <div className="text-xs text-[#9A9A9A] print:text-black">
                Mode : {order.delivery_type === 'domicile' ? '🏠 À Domicile' : '🏢 Bureau Stop-Desk'}
              </div>
              {order.order_notes && (
                <div className="text-xs text-amber-300/80 bg-amber-950/20 p-2 rounded border border-amber-500/20 print:text-black print:border-gray-300">
                  Note client : &quot;{order.order_notes}&quot;
                </div>
              )}
            </div>
          </div>

          {/* 2. ORDER ITEMS TABLE */}
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-wider text-[#9A9A9A] font-bold block print:text-black">
              Articles Inclus dans le Colis
            </span>
            <div className="bg-[#141414] rounded-xl border border-white/5 overflow-hidden print:border-gray-300 print:bg-white">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#181818] text-[#9A9A9A] uppercase text-[10px] border-b border-white/5 print:bg-gray-100 print:text-black">
                    <th className="p-3">Désignation</th>
                    <th className="p-3 text-center">Format</th>
                    <th className="p-3 text-center">Quantité</th>
                    <th className="p-3 text-right">Prix Unitaire</th>
                    <th className="p-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 print:divide-gray-300 print:text-black">
                  {order.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <img
                            src={item.image}
                            alt=""
                            className="w-8 h-8 rounded object-cover bg-black border border-white/10 print:hidden"
                          />
                          <div>
                            <span className="font-bold text-white print:text-black block">
                              {item.brand} - {item.name}
                            </span>
                            <span className="text-[10px] text-[#9A9A9A] print:text-black">
                              {item.type}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 text-center font-mono">{item.volume_ml}ml</td>
                      <td className="p-3 text-center font-bold">{item.quantity}</td>
                      <td className="p-3 text-right font-mono">{formatDZD(item.price)}</td>
                      <td className="p-3 text-right font-mono font-bold text-[#F3E5AB] print:text-black">
                        {formatDZD(item.price * item.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* FINANCIAL RECAP */}
              <div className="p-4 bg-[#161616] border-t border-white/5 space-y-1.5 text-xs print:bg-gray-50 print:text-black">
                <div className="flex justify-between text-[#9A9A9A] print:text-black">
                  <span>Sous-total articles :</span>
                  <span>{formatDZD(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#9A9A9A] print:text-black">
                  <span>Frais de livraison ({order.wilaya_name}) :</span>
                  <span>{formatDZD(order.shipping_cost)}</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex justify-between items-center text-sm font-bold">
                  <span className="text-white print:text-black">TOTAL NET ENCAISSEMENT (COD) :</span>
                  <span className="text-[#D4AF37] font-serif text-lg print:text-black">
                    {formatDZD(order.total_amount)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 3. STATUS & PRIVATE NOTES CONTROL (HIDDEN ON PRINT) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 print:hidden pt-2 border-t border-white/10">
            {/* STATUS UPDATE */}
            <div>
              <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5">
                Statut de la Commande
              </label>
              <select
                value={currentStatus}
                onChange={(e) => setCurrentStatus(e.target.value as OrderStatus)}
                className="w-full bg-[#181818] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              >
                {statusOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* PRIVATE ADMIN NOTES */}
            <div>
              <label className="text-xs text-[#9A9A9A] uppercase tracking-wider block mb-1.5">
                Notes Privées / Suivi Interne
              </label>
              <input
                type="text"
                placeholder="Ex: Client VIP, bordereau Yalidine YAL-XXXX..."
                value={privateNotes}
                onChange={(e) => setPrivateNotes(e.target.value)}
                className="w-full bg-[#181818] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>
          </div>

          {/* SAVE BUTTON (HIDDEN ON PRINT) */}
          <div className="pt-2 flex justify-end gap-3 print:hidden">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#161616] text-white/70 hover:text-white text-xs"
            >
              Fermer
            </button>
            <button
              onClick={handleSave}
              className="gold-button px-6 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-1.5"
            >
              {savedFeedback ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Enregistré !</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Sauvegarder les Changements</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

