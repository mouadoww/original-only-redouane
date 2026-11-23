'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  CheckCircle2, 
  Truck, 
  MapPin, 
  Phone, 
  User, 
  ShieldCheck, 
  MessageSquare,
  ArrowRight,
  Clock,
  Sparkles
} from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { ALGERIA_WILAYAS, getWilayaByCode } from '@/data/wilayas';
import { formatDZD, generateTrackingCode, getCustomerConfirmationWhatsAppUrl } from '@/lib/utils';
import { createOrder } from '@/lib/store-data';
import { Order, OrderItem } from '@/types';
import confetti from 'canvas-confetti';
import Link from 'next/link';

export function CheckoutModal() {
  const {
    items,
    isCheckoutOpen,
    setIsCheckoutOpen,
    checkoutDirectItem,
    clearCart,
  } = useCart();

  // Active items being checked out (either the single direct item from "Commander Rapide" or full cart)
  const activeItems: OrderItem[] = checkoutDirectItem
    ? [
        {
          product_id: checkoutDirectItem.product_id,
          name: checkoutDirectItem.name,
          brand: checkoutDirectItem.brand,
          volume_ml: checkoutDirectItem.volume_ml,
          type: checkoutDirectItem.type,
          price: checkoutDirectItem.price,
          quantity: checkoutDirectItem.quantity,
          image: checkoutDirectItem.image,
          variant_id: checkoutDirectItem.variant_id,
        },
      ]
    : items.map((i) => ({
        product_id: i.product_id,
        name: i.name,
        brand: i.brand,
        volume_ml: i.volume_ml,
        type: i.type,
        price: i.price,
        quantity: i.quantity,
        image: i.image,
        variant_id: i.variant_id,
      }));

  const subtotal = activeItems.reduce((acc, i) => acc + i.price * i.quantity, 0);

  // Form State
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerPhoneAlt, setCustomerPhoneAlt] = useState('');
  const [wilayaCode, setWilayaCode] = useState('16'); // Default to Alger
  const [commune, setCommune] = useState('Hydra');
  const [deliveryType, setDeliveryType] = useState<'domicile' | 'stopdesk'>('domicile');
  const [orderNotes, setOrderNotes] = useState('');

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const selectedWilaya = getWilayaByCode(wilayaCode) || ALGERIA_WILAYAS[15]; // Alger default

  // Free shipping over 30,000 DZD in Alger (wilaya 16)
  const isFreeAlgiers = wilayaCode === '16' && subtotal >= 30000;
  const shippingCost = isFreeAlgiers
    ? 0
    : deliveryType === 'domicile'
    ? selectedWilaya.home_price
    : selectedWilaya.stopdesk_price;

  const totalAmount = subtotal + shippingCost;

  // Whenever wilaya changes, suggest the first commune of that wilaya
  useEffect(() => {
    if (selectedWilaya.communes && selectedWilaya.communes.length > 0) {
      setCommune(selectedWilaya.communes[0]);
    }
  }, [wilayaCode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!customerName.trim()) {
      setErrorMsg('Veuillez saisir votre nom complet.');
      return;
    }

    if (!customerPhone.trim() || customerPhone.replace(/\D/g, '').length < 9) {
      setErrorMsg('Veuillez saisir un numéro de téléphone algérien valide (ex: 0555 12 34 56).');
      return;
    }

    if (!commune.trim()) {
      setErrorMsg('Veuillez préciser votre commune ou adresse de livraison.');
      return;
    }

    if (activeItems.length === 0) {
      setErrorMsg('Votre panier est vide.');
      return;
    }

    setIsSubmitting(true);

    try {
      const trackingCode = generateTrackingCode();

      const newOrderData = {
        tracking_code: trackingCode,
        customer_name: customerName.trim(),
        customer_phone: customerPhone.trim(),
        customer_phone_alt: customerPhoneAlt.trim() || undefined,
        wilaya_code: selectedWilaya.code,
        wilaya_name: selectedWilaya.name,
        commune: commune.trim(),
        delivery_type: deliveryType,
        shipping_cost: shippingCost,
        items: activeItems,
        subtotal,
        total_amount: totalAmount,
        order_notes: orderNotes.trim() || undefined,
        status: 'nouveau' as const,
      };

      const savedOrder = await createOrder(newOrderData);
      setSubmittedOrder(savedOrder);

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#F3E5AB', '#FFFFFF'],
        });
      } catch (e) {
        // ignore confetti errors
      }

      // If checking out full cart, clear it
      if (!checkoutDirectItem) {
        clearCart();
      }
    } catch (err) {
      console.error('Order checkout error:', err);
      setErrorMsg('Une erreur est survenue lors de la validation. Veuillez réessayer ou commander sur WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setSubmittedOrder(null);
  };

  if (!isCheckoutOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-2xl bg-[#0D0D0D] border border-[#D4AF37]/35 rounded-2xl shadow-2xl overflow-hidden relative"
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-10 p-2 text-white/60 hover:text-white rounded-full bg-black/40 hover:bg-black/80 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedOrder ? (
          /* ================= SUCCESS CONFIRMATION SCREEN ================= */
          <div className="p-6 sm:p-8 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-[#D4AF37]/15 border-2 border-[#D4AF37] mx-auto flex items-center justify-center shadow-lg">
              <CheckCircle2 className="w-10 h-10 text-[#D4AF37]" />
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                Commande Enregistrée avec Succès
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold mt-1">
                Merci {submittedOrder.customer_name} !
              </h2>
              <p className="text-sm text-[#9A9A9A] mt-2 max-w-md mx-auto">
                Votre commande de parfum 100% original est en cours de traitement. Notre équipe vous contactera sous peu pour confirmation.
              </p>
            </div>

            {/* TRACKING BADGE */}
            <div className="bg-[#141414] border border-[#D4AF37]/30 rounded-xl p-4 max-w-md mx-auto">
              <span className="text-xs text-[#9A9A9A] block uppercase tracking-wider">
                Numéro de Suivi Unique
              </span>
              <span className="font-mono text-2xl font-bold text-[#F3E5AB] tracking-widest mt-1 block">
                {submittedOrder.tracking_code}
              </span>
              <div className="text-xs text-white/60 mt-2 flex items-center justify-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                Délai estimé : {selectedWilaya.estimated_days} &middot; Paiement à la livraison
              </div>
            </div>

            {/* ORDER ITEMS SUMMARY */}
            <div className="bg-[#111111] rounded-xl p-4 text-left border border-white/5 space-y-2 max-h-48 overflow-y-auto">
              {submittedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <span className="text-white">
                    {item.quantity}x {item.brand} - {item.name} ({item.volume_ml}ml)
                  </span>
                  <span className="text-[#F3E5AB] font-semibold">
                    {formatDZD(item.price * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="pt-2 border-t border-white/10 flex justify-between items-center text-sm font-bold">
                <span className="text-white">Total Net à Payer (COD)</span>
                <span className="text-[#D4AF37]">{formatDZD(submittedOrder.total_amount)}</span>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="space-y-3 pt-2">
              <a
                href={getCustomerConfirmationWhatsAppUrl(submittedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-black font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 text-sm tracking-wider uppercase shadow-xl transition-all hover:scale-[1.01]"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>Confirmer Immédiatement sur WhatsApp</span>
              </a>

              <div className="flex gap-3">
                <Link
                  href={`/suivi?code=${submittedOrder.tracking_code}`}
                  onClick={handleClose}
                  className="flex-1 gold-button-outline py-3 rounded-xl text-xs uppercase tracking-widest text-center"
                >
                  Suivre l&apos;acheminement
                </Link>
                <button
                  onClick={handleClose}
                  className="flex-1 bg-[#1A1A1A] hover:bg-[#222222] text-white/80 py-3 rounded-xl text-xs uppercase tracking-widest"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ================= 1-CLICK COD CHECKOUT FORM ================= */
          <form onSubmit={handleSubmit} className="p-5 sm:p-7 space-y-6">
            {/* MODAL HEADER */}
            <div className="border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                  Validation Express &middot; 58 Wilayas
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl text-white font-bold mt-1">
                Commander en 1 Clic (Paiement à la Livraison)
              </h2>
              <p className="text-xs text-[#9A9A9A] mt-1">
                Aucune carte bancaire requise. Payez en espèces lors de la réception de votre flacon authentique.
              </p>
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-200 text-xs rounded-xl">
                {errorMsg}
              </div>
            )}

            {/* ORDER ITEMS RECAP ACCORDION */}
            <div className="bg-[#141414] p-3.5 rounded-xl border border-white/5 space-y-2">
              <span className="text-[11px] uppercase tracking-wider text-[#9A9A9A] block">
                Articles commandés ({activeItems.reduce((acc, i) => acc + i.quantity, 0)})
              </span>
              <div className="space-y-2 max-h-32 overflow-y-auto pr-1">
                {activeItems.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-9 h-9 rounded object-cover bg-black border border-white/10"
                      />
                      <div className="truncate">
                        <span className="font-semibold text-white block truncate">{item.name}</span>
                        <span className="text-[11px] text-[#9A9A9A]">
                          {item.quantity}x {item.volume_ml}ml &middot; {item.type}
                        </span>
                      </div>
                    </div>
                    <span className="text-[#F3E5AB] font-semibold flex-shrink-0">
                      {formatDZD(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CLIENT DETAILS SECTION */}
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* NOM COMPLET */}
                <div>
                  <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5" /> Nom et Prénom *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Karim Boukhalfa"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#141414] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                  />
                </div>

                {/* NUMÉRO DE TÉLÉPHONE */}
                <div>
                  <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" /> Numéro de Téléphone *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="Ex: 0555 12 34 56 ou 0661..."
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-[#141414] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none transition-colors font-mono"
                  />
                </div>
              </div>

              {/* TÉLÉPHONE SECONDAIRE */}
              <div>
                <label className="text-xs text-[#9A9A9A] uppercase tracking-wider block mb-1.5">
                  Deuxième Numéro (Facultatif en cas d&apos;injoignabilité)
                </label>
                <input
                  type="tel"
                  placeholder="Ex: 0770 00 11 22"
                  value={customerPhoneAlt}
                  onChange={(e) => setCustomerPhoneAlt(e.target.value)}
                  className="w-full bg-[#141414] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2 text-sm text-white placeholder-white/30 focus:outline-none transition-colors font-mono"
                />
              </div>

              {/* WILAYA & COMMUNE SELECTORS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" /> Wilaya (58 Wilayas) *
                  </label>
                  <select
                    value={wilayaCode}
                    onChange={(e) => setWilayaCode(e.target.value)}
                    className="w-full bg-[#141414] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                  >
                    {ALGERIA_WILAYAS.map((w) => (
                      <option key={w.code} value={w.code} className="bg-[#141414] text-white">
                        {w.code} - {w.name} ({w.ar_name})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5">
                    Commune ou Adresse Précise *
                  </label>
                  <input
                    type="text"
                    required
                    list="communes-list"
                    placeholder="Ex: Chéraga, Hydra, Bir El Djir..."
                    value={commune}
                    onChange={(e) => setCommune(e.target.value)}
                    className="w-full bg-[#141414] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                  />
                  <datalist id="communes-list">
                    {selectedWilaya.communes.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>
              </div>

              {/* MODE DE LIVRAISON SELECTOR */}
              <div>
                <label className="text-xs text-[#9A9A9A] uppercase tracking-wider block mb-2">
                  Mode de Livraison pour {selectedWilaya.name}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* DOMICILE */}
                  <div
                    onClick={() => setDeliveryType('domicile')}
                    className={`cursor-pointer p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                      deliveryType === 'domicile'
                        ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-white'
                        : 'bg-[#141414] border-white/10 text-white/70 hover:border-white/20'
                    }`}
                  >
                    <Truck className={`w-5 h-5 flex-shrink-0 mt-0.5 ${deliveryType === 'domicile' ? 'text-[#D4AF37]' : 'text-[#9A9A9A]'}`} />
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-xs text-white">À Domicile</span>
                        <span className="text-xs font-bold text-[#F3E5AB]">
                          {isFreeAlgiers ? 'GRATUIT' : formatDZD(selectedWilaya.home_price)}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#9A9A9A] block mt-0.5">
                        Livreur chez vous ({selectedWilaya.estimated_days})
                      </span>
                    </div>
                  </div>

                  {/* STOP-DESK */}
                  <div
                    onClick={() => setDeliveryType('stopdesk')}
                    className={`cursor-pointer p-3.5 rounded-xl border transition-all flex items-start gap-3 ${
                      deliveryType === 'stopdesk'
                        ? 'bg-[#D4AF37]/10 border-[#D4AF37] text-white'
                        : 'bg-[#141414] border-white/10 text-white/70 hover:border-white/20'
                    }`}
                  >
                    <MapPin className={`w-5 h-5 flex-shrink-0 mt-0.5 ${deliveryType === 'stopdesk' ? 'text-[#D4AF37]' : 'text-[#9A9A9A]'}`} />
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-xs text-white">Bureau Stop-Desk</span>
                        <span className="text-xs font-bold text-[#F3E5AB]">
                          {formatDZD(selectedWilaya.stopdesk_price)}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#9A9A9A] block mt-0.5">
                        Retrait en agence express ({selectedWilaya.estimated_days})
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* REMARQUE LIVREUR */}
              <div>
                <label className="text-xs text-[#9A9A9A] uppercase tracking-wider block mb-1.5">
                  Instructions de livraison (Facultatif)
                </label>
                <input
                  type="text"
                  placeholder="Ex: Appeler avant d'arriver, livrer l'après-midi..."
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  className="w-full bg-[#141414] border border-white/10 focus:border-[#D4AF37] rounded-xl px-4 py-2 text-xs text-white placeholder-white/30 focus:outline-none"
                />
              </div>
            </div>

            {/* TOTAL CALCULATION FOOTER */}
            <div className="bg-[#141414] p-4 rounded-xl border border-[#D4AF37]/25 space-y-2">
              <div className="flex justify-between text-xs text-[#9A9A9A]">
                <span>Sous-total articles :</span>
                <span className="text-white font-medium">{formatDZD(subtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-[#9A9A9A]">
                <span>Frais de livraison ({selectedWilaya.name}) :</span>
                <span className="text-white font-medium">
                  {isFreeAlgiers ? (
                    <span className="text-[#D4AF37] font-bold">Gratuit (Promo Alger)</span>
                  ) : (
                    formatDZD(shippingCost)
                  )}
                </span>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between items-center">
                <div>
                  <span className="text-xs uppercase tracking-wider text-white font-bold block">
                    Total Net à Payer
                  </span>
                  <span className="text-[11px] text-[#D4AF37] flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" /> Paiement à la réception du colis
                  </span>
                </div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-[#F3E5AB]">
                  {formatDZD(totalAmount)}
                </span>
              </div>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full gold-button py-4 rounded-xl flex items-center justify-center gap-2 text-sm uppercase tracking-widest font-bold shadow-2xl transition-transform active:scale-[0.99] disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>Enregistrement en cours...</span>
              ) : (
                <>
                  <span>Confirmer Ma Commande (Paiement Cash)</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
}

