'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, ArrowRight } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { formatDZD } from '@/lib/utils';
import Link from 'next/link';

export function CartDrawer() {
  const {
    items,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    removeItem,
    updateQuantity,
    subtotal,
    setIsCheckoutOpen,
  } = useCart();

  const FREE_SHIPPING_THRESHOLD = 30000;
  const progressPercent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const amountRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handleProceedToCheckout = () => {
    setIsCartDrawerOpen(false);
    setIsCheckoutOpen(true);
  };

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartDrawerOpen(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-screen max-w-md bg-[#0D0D0D] border-l border-[#D4AF37]/30 flex flex-col justify-between shadow-2xl"
            >
              {/* HEADER */}
              <div className="p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                  <h3 className="font-serif text-lg tracking-wider text-white uppercase font-bold">
                    Votre Panier d&apos;Élite
                  </h3>
                </div>
                <button
                  onClick={() => setIsCartDrawerOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* FREE SHIPPING PROGRESS BAR */}
              <div className="px-6 py-3 bg-[#141414] border-b border-white/5">
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-[#9A9A9A]">
                    {amountRemaining === 0
                      ? '✨ Félicitations ! Livraison Gratuite sur Alger débloquée'
                      : `Encore ${formatDZD(amountRemaining)} pour la livraison gratuite`}
                  </span>
                  <span className="text-[#D4AF37] font-semibold">{progressPercent}%</span>
                </div>
                <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* CART ITEMS LIST */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-[#9A9A9A]">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                      <ShoppingBag className="w-8 h-8 text-[#D4AF37]/60" />
                    </div>
                    <p className="font-serif text-white text-base">Votre panier est vide</p>
                    <p className="text-xs max-w-xs text-white/50">
                      Explorez notre collection exclusive de parfums originaux et coffrets de luxe.
                    </p>
                    <Link
                      href="/catalogue"
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="gold-button px-6 py-2.5 rounded-lg text-xs uppercase tracking-widest font-semibold mt-2"
                    >
                      Découvrir la Collection
                    </Link>
                  </div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      layout
                      key={item.variant_id}
                      className="flex gap-4 p-3.5 bg-[#141414] rounded-xl border border-white/5 relative group"
                    >
                      <div className="w-20 h-20 bg-black rounded-lg overflow-hidden border border-[#D4AF37]/20 flex-shrink-0 relative">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold">
                          {item.brand}
                        </span>
                        <h4 className="font-serif text-sm text-white font-medium truncate">
                          {item.name}
                        </h4>
                        <div className="text-xs text-[#9A9A9A] mt-0.5">
                          {item.volume_ml}ml &middot; {item.type}
                        </div>
                        <div className="text-sm font-semibold text-[#F3E5AB] mt-1.5">
                          {formatDZD(item.price)}
                        </div>

                        {/* QUANTITY CONTROLS */}
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center border border-white/15 rounded-lg bg-black/40 overflow-hidden">
                            <button
                              onClick={() => updateQuantity(item.variant_id, -1)}
                              className="px-2 py-1 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.variant_id, 1)}
                              className="px-2 py-1 text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeItem(item.variant_id)}
                            className="p-1 text-white/40 hover:text-red-400 transition-colors"
                            title="Supprimer l'article"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* FOOTER & CHECKOUT CTA */}
              {items.length > 0 && (
                <div className="p-6 bg-[#111111] border-t border-[#D4AF37]/20 space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#9A9A9A] uppercase tracking-wider text-xs">
                      Sous-total (Hors livraison)
                    </span>
                    <span className="font-serif text-lg font-bold text-[#F3E5AB]">
                      {formatDZD(subtotal)}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#9A9A9A] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Paiement à la livraison après inspection du colis
                  </p>

                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full gold-button py-3.5 rounded-xl flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold shadow-lg"
                  >
                    <span>Commander Maintenant (COD)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

