'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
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
  Sparkles,
  Copy,
  Check,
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
  const [wilayaCode, setWilayaCode] = useState('16'); // Alger default
  const [commune, setCommune] = useState('Hydra');
  const [deliveryType, setDeliveryType] = useState<'domicile' | 'stopdesk'>('domicile');
  const [orderNotes, setOrderNotes] = useState('');

  // Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedWilaya = getWilayaByCode(wilayaCode) || ALGERIA_WILAYAS[15];

  const isFreeAlgiers = wilayaCode === '16' && subtotal >= 30000;
  const shippingCost = isFreeAlgiers
    ? 0
    : deliveryType === 'domicile'
    ? selectedWilaya.home_price
    : selectedWilaya.stopdesk_price;

  const totalAmount = subtotal + shippingCost;

  useEffect(() => {
    if (selectedWilaya.communes && selectedWilaya.communes.length > 0) {
      setCommune(selectedWilaya.communes[0]);
    }
  }, [wilayaCode]);

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) handleClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCheckoutOpen, isSubmitting]);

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

      try {
        confetti({
          particleCount: 90,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#D4AF37', '#F3E5AB', '#FFFFFF'],
        });
      } catch {
        // ignore confetti errors
      }

      if (!checkoutDirectItem) {
        clearCart();
      }
    } catch (err) {
      console.error('Order checkout error:', err);
      setErrorMsg(
        'Une erreur est survenue lors de la validation. Veuillez réessayer ou commander sur WhatsApp.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsCheckoutOpen(false);
    setSubmittedOrder(null);
    setErrorMsg('');
  };

  const handleCopyTracking = (code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  if (!isCheckoutOpen) return null;

  return (
    <div
      onClick={() => !isSubmitting && handleClose()}
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-lg flex items-center justify-center p-3 sm:p-6"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${
          submittedOrder ? 'max-w-xl' : 'max-w-4xl'
        } bg-[#0C0C0C] border border-[#D4AF37]/35 rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden relative my-auto`}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 z-20 p-2 text-white/60 hover:text-white rounded-full bg-black/50 hover:bg-black border border-white/10 transition-colors"
          aria-label="Fermer"
        >
          <X className="w-5 h-5" />
        </button>

        {submittedOrder ? (
          /* ================= SUCCESS CONFIRMATION SCREEN ================= */
          <div className="p-6 sm:p-9 text-center space-y-6">
            <div className="w-20 h-20 rounded-full bg-[#D4AF37]/15 border-2 border-[#D4AF37] mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.25)]">
              <CheckCircle2 className="w-10 h-10 text-[#D4AF37]" />
            </div>

            <div>
              <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4AF37] font-semibold">
                Commande Enregistrée avec Succès
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold mt-1.5">
                Merci {submittedOrder.customer_name} !
              </h2>
              <p className="text-xs sm:text-sm text-[#9A9A9A] mt-2 max-w-md mx-auto leading-relaxed">
                Votre commande de parfum 100% original est transmise à notre équipe à Alger. Nous vous appellerons sous peu pour confirmer l&apos;expédition.
              </p>
            </div>

            {/* TRACKING BADGE */}
            <div className="bg-[#141414] border border-[#D4AF37]/35 rounded-2xl p-4 max-w-md mx-auto">
              <span className="text-[10px] text-[#9A9A9A] block uppercase tracking-[0.2em]">
                Numéro de Suivi Unique
              </span>
              <div className="flex items-center justify-center gap-2.5 mt-1">
                <span className="font-mono text-2xl font-bold text-[#F3E5AB] tracking-widest">
                  {submittedOrder.tracking_code}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyTracking(submittedOrder.tracking_code)}
                  className="p-1.5 rounded-lg bg-black/50 border border-white/10 text-white/70 hover:text-[#D4AF37] transition-colors"
                  title="Copier le code"
                >
                  {copiedCode ? (
                    <Check className="w-4 h-4 text-[#25D366]" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="text-xs text-white/60 mt-2 flex items-center justify-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                Délai estimé : {selectedWilaya.estimated_days} &middot; Paiement Cash COD
              </div>
            </div>

            {/* ORDER ITEMS SUMMARY */}
            <div className="bg-[#121212] rounded-2xl p-4 text-left border border-white/10 space-y-2.5 max-h-48 overflow-y-auto">
              {submittedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <span className="text-white/90">
                    {item.quantity}x {item.brand} - {item.name} ({item.volume_ml}ml)
                  </span>
                  <span className="text-[#F3E5AB] font-semibold">
                    {formatDZD(item.price * item.quantity)}
                  </span>
                </div>
              ))}
              <div className="pt-2.5 border-t border-white/10 flex justify-between items-center text-sm font-bold">
                <span className="text-white">Total Net à Payer (COD)</span>
                <span className="font-serif text-lg text-[#D4AF37]">
                  {formatDZD(submittedOrder.total_amount)}
                </span>
              </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="space-y-3 pt-1">
              <a
                href={getCustomerConfirmationWhatsAppUrl(submittedOrder)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#20BD5A] text-black font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm tracking-wider uppercase shadow-xl transition-all hover:scale-[1.01]"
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
                  Suivre mon colis
                </Link>
                <button
                  onClick={handleClose}
                  className="flex-1 bg-[#181818] hover:bg-[#222222] text-white/80 py-3 rounded-xl text-xs uppercase tracking-widest"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* ================= 2-COLUMN 1-CLICK COD CHECKOUT FORM ================= */
          <form onSubmit={handleSubmit}>
            {/* MODAL HEADER */}
            <div className="px-6 py-5 border-b border-white/10 bg-[#101010] pr-14">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-[10px] uppercase tracking-[0.24em] text-[#D4AF37] font-bold">
                  Validation Express &middot; 58 Wilayas d&apos;Algérie
                </span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl text-white font-bold mt-1">
                Finaliser Votre Commande (Paiement à la Livraison)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* LEFT: CUSTOMER & WILAYA FORM (7 COLS) */}
              <div className="lg:col-span-7 p-5 sm:p-7 space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-red-950/60 border border-red-500/40 text-red-200 text-xs rounded-xl">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* NOM COMPLET */}
                  <div>
                    <label className="text-[11px] text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5" /> Nom et Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Karim Boukhalfa"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-[#151515] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                    />
                  </div>

                  {/* TÉLÉPHONE */}
                  <div>
                    <label className="text-[11px] text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5" /> Téléphone Mobile *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0555 12 34 56"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full bg-[#151515] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none transition-colors font-mono"
                    />
                  </div>
                </div>

                {/* WILAYA & COMMUNE */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" /> Wilaya (58 Wilayas) *
                    </label>
                    <select
                      value={wilayaCode}
                      onChange={(e) => setWilayaCode(e.target.value)}
                      className="w-full bg-[#151515] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      {ALGERIA_WILAYAS.map((w) => (
                        <option key={w.code} value={w.code} className="bg-[#151515] text-white">
                          {w.code} - {w.name} ({w.ar_name})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5">
                      Commune / Adresse *
                    </label>
                    <input
                      type="text"
                      required
                      list="communes-list"
                      placeholder="Ex: Chéraga, Hydra..."
                      value={commune}
                      onChange={(e) => setCommune(e.target.value)}
                      className="w-full bg-[#151515] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none transition-colors"
                    />
                    <datalist id="communes-list">
                      {selectedWilaya.communes.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                  </div>
                </div>

                {/* QUICK COMMUNE CHIPS */}
                {selectedWilaya.communes.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[10px] text-[#9A9A9A] mr-1">Communes rapides :</span>
                    {selectedWilaya.communes.slice(0, 5).map((c) => (
                      <button
                        type="button"
                        key={c}
                        onClick={() => setCommune(c)}
                        className={`text-[10px] px-2.5 py-1 rounded-full border transition-colors ${
                          commune === c
                            ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#F3E5AB]'
                            : 'bg-[#161616] border-white/10 text-[#9A9A9A] hover:text-white'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                )}

                {/* MODE DE LIVRAISON */}
                <div>
                  <label className="text-[11px] text-[#9A9A9A] uppercase tracking-wider block mb-2 font-semibold">
                    Mode de Livraison pour {selectedWilaya.name}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div
                      onClick={() => setDeliveryType('domicile')}
                      className={`cursor-pointer p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                        deliveryType === 'domicile'
                          ? 'bg-[#D4AF37]/12 border-[#D4AF37] text-white shadow-[0_0_18px_rgba(212,175,55,0.12)]'
                          : 'bg-[#141414] border-white/10 text-white/70 hover:border-white/25'
                      }`}
                    >
                      <Truck
                        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          deliveryType === 'domicile' ? 'text-[#D4AF37]' : 'text-[#9A9A9A]'
                        }`}
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-xs text-white">À Domicile</span>
                          <span className="text-xs font-bold text-[#F3E5AB]">
                            {isFreeAlgiers ? 'GRATUIT' : formatDZD(selectedWilaya.home_price)}
                          </span>
                        </div>
                        <span className="text-[10px] text-[#9A9A9A] block mt-0.5">
                          Livreur chez vous ({selectedWilaya.estimated_days})
                        </span>
                      </div>
                    </div>

                    <div
                      onClick={() => setDeliveryType('stopdesk')}
                      className={`cursor-pointer p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                        deliveryType === 'stopdesk'
                          ? 'bg-[#D4AF37]/12 border-[#D4AF37] text-white shadow-[0_0_18px_rgba(212,175,55,0.12)]'
                          : 'bg-[#141414] border-white/10 text-white/70 hover:border-white/25'
                      }`}
                    >
                      <MapPin
                        className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                          deliveryType === 'stopdesk' ? 'text-[#D4AF37]' : 'text-[#9A9A9A]'
                        }`}
                      />
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-xs text-white">Stop-Desk</span>
                          <span className="text-xs font-bold text-[#F3E5AB]">
                            {formatDZD(selectedWilaya.stopdesk_price)}
                          </span>
                        </div>
                        <span className="text-[10px] text-[#9A9A9A] block mt-0.5">
                          Retrait en agence ({selectedWilaya.estimated_days})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* OPTIONAL FIELDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] text-[#9A9A9A] uppercase tracking-wider block mb-1">
                      Tél Secondaire (Facultatif)
                    </label>
                    <input
                      type="tel"
                      placeholder="0770..."
                      value={customerPhoneAlt}
                      onChange={(e) => setCustomerPhoneAlt(e.target.value)}
                      className="w-full bg-[#151515] border border-white/10 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-xs text-white placeholder-white/30 focus:outline-none font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-[#9A9A9A] uppercase tracking-wider block mb-1">
                      Note Livreur (Facultatif)
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Appeler après 17h..."
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      className="w-full bg-[#151515] border border-white/10 focus:border-[#D4AF37] rounded-xl px-3.5 py-2 text-xs text-white placeholder-white/30 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT: ORDER SUMMARY & SUBMIT (5 COLS) */}
              <div className="lg:col-span-5 bg-[#111111] border-t lg:border-t-0 lg:border-l border-white/10 p-5 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-bold">
                      Récapitulatif
                    </span>
                    <span className="text-[11px] text-[#9A9A9A]">
                      {activeItems.reduce((acc, i) => acc + i.quantity, 0)} flacon(s)
                    </span>
                  </div>

                  {/* ITEMS */}
                  <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                    {activeItems.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#161616] border border-white/5 text-xs"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded-lg object-cover bg-black border border-white/10 flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <span className="font-semibold text-white block truncate">
                              {item.name}
                            </span>
                            <span className="text-[10px] text-[#9A9A9A] block truncate">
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

                  {/* TOTALS */}
                  <div className="p-4 rounded-2xl bg-[#161616] border border-[#D4AF37]/25 space-y-2.5">
                    <div className="flex justify-between text-xs text-[#9A9A9A]">
                      <span>Sous-total articles</span>
                      <span className="text-white font-medium">{formatDZD(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-[#9A9A9A]">
                      <span>Livraison ({selectedWilaya.name})</span>
                      <span className="text-white font-medium">
                        {isFreeAlgiers ? (
                          <span className="text-[#D4AF37] font-bold">Gratuite (Alger)</span>
                        ) : (
                          formatDZD(shippingCost)
                        )}
                      </span>
                    </div>
                    <div className="pt-2.5 border-t border-white/10 flex justify-between items-baseline">
                      <span className="text-xs uppercase tracking-wider text-white font-bold">
                        Total Net (COD)
                      </span>
                      <span className="font-serif text-2xl font-bold text-[#F3E5AB]">
                        {formatDZD(totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-[11px] text-[#9A9A9A] bg-black/40 p-3 rounded-xl border border-white/5">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <span>
                      Aucune carte requise. Vous inspectez et payez en espèces à la livraison.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gold-button py-4 rounded-xl flex items-center justify-center gap-2 text-xs sm:text-sm uppercase tracking-[0.16em] shadow-2xl disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Validation en cours...</span>
                    ) : (
                      <>
                        <span>Confirmer Ma Commande</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
