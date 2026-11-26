'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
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
    clearCart,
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
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-8 sm:pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 320 }}
              className="w-screen max-w-md bg-[#0B0B0B] border-l border-[#D4AF37]/30 flex flex-col justify-between shadow-[0_0_60px_rgba(0,0,0,0.95)]"
            >
              {/* HEADER */}
              <div className="p-5 sm:p-6 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30">
                    <ShoppingBag className="w-4.5 h-4.5 text-[#D4AF37]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-base sm:text-lg tracking-wider text-white uppercase font-bold">
                      Votre Sélection
                    </h3>
                    <span className="text-[10px] text-[#9A9A9A] uppercase tracking-widest">
                      {items.reduce((acc, i) => acc + i.quantity, 0)} article(s)
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {items.length > 0 && (
                    <button
                      onClick={clearCart}
                      className="text-[10px] uppercase tracking-wider text-[#9A9A9A] hover:text-red-400 transition-colors px-2 py-1"
                    >
                      Vider
                    </button>
                  )}
                  <button
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="p-2 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                    aria-label="Fermer le panier"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* FREE SHIPPING PROGRESS BAR */}
              <div className="px-6 py-3.5 bg-[#121212] border-b border-white/5">
                <div className="flex justify-between items-center text-xs mb-2 gap-2">
                  <span className="text-[#BDBDBD] flex items-center gap-1.5 text-[11px]">
                    <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] flex-shrink-0" />
                    {amountRemaining === 0
                      ? 'Livraison Gratuite sur Alger débloquée !'
                      : `Encore ${formatDZD(amountRemaining)} pour Alger offert`}
                  </span>
                  <span className="text-[#D4AF37] font-bold font-mono text-[11px]">
                    {progressPercent}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-black/70 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full bg-gradient-to-r from-[#B88B28] via-[#D4AF37] to-[#F3E5AB] rounded-full"
                  />
                </div>
              </div>

              {/* CART ITEMS LIST */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-3.5">
                {items.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-[#9A9A9A] px-4">
                    <div className="w-20 h-20 rounded-full bg-[#141414] flex items-center justify-center border border-[#D4AF37]/25">
                      <ShoppingBag className="w-8 h-8 text-[#D4AF37]/60" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-serif text-white text-lg">Votre panier est vide</p>
                      <p className="text-xs max-w-xs text-white/50 leading-relaxed">
                        Explorez notre collection exclusive de parfums originaux, testeurs certifiés et décants de luxe.
                      </p>
                    </div>
                    <Link
                      href="/catalogue"
                      onClick={() => setIsCartDrawerOpen(false)}
                      className="gold-button px-7 py-3 rounded-xl text-xs uppercase tracking-widest mt-2"
                    >
                      Découvrir la Collection
                    </Link>
                  </div>
                ) : (
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        key={item.variant_id}
                        className="flex gap-3.5 p-3.5 bg-[#121212] rounded-2xl border border-white/10 hover:border-[#D4AF37]/30 transition-colors relative group"
                      >
                        <Link
                          href={`/produit/${item.slug}`}
                          onClick={() => setIsCartDrawerOpen(false)}
                          className="w-20 h-24 bg-black rounded-xl overflow-hidden border border-[#D4AF37]/20 flex-shrink-0"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </Link>

                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">
                              {item.brand}
                            </span>
                            <h4 className="font-serif text-sm text-white font-semibold truncate">
                              {item.name}
                            </h4>
                            <div className="text-[11px] text-[#9A9A9A] mt-0.5 truncate">
                              {item.volume_ml}ml &middot; {item.type}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <div className="flex items-center border border-white/15 rounded-lg bg-black/50 overflow-hidden">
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

                            <div className="flex items-center gap-2.5">
                              <span className="text-sm font-serif font-bold text-[#F3E5AB]">
                                {formatDZD(item.price * item.quantity)}
                              </span>
                              <button
                                onClick={() => removeItem(item.variant_id)}
                                className="p-1.5 text-white/40 hover:text-red-400 transition-colors rounded-lg hover:bg-red-400/10"
                                title="Supprimer l'article"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>

              {/* FOOTER & CHECKOUT CTA */}
              {items.length > 0 && (
                <div className="p-5 sm:p-6 bg-[#101010] border-t border-[#D4AF37]/25 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#9A9A9A] uppercase tracking-wider text-xs">
                      Sous-total (Hors livraison)
                    </span>
                    <span className="font-serif text-xl font-bold text-[#F3E5AB]">
                      {formatDZD(subtotal)}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#9A9A9A] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                    <span>Paiement en espèces à la livraison après vérification du flacon.</span>
                  </p>

                  <button
                    onClick={handleProceedToCheckout}
                    className="w-full gold-button py-4 rounded-xl flex items-center justify-center gap-2 text-xs uppercase tracking-[0.18em] shadow-xl"
                  >
                    <span>Valider la Commande (COD)</span>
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
