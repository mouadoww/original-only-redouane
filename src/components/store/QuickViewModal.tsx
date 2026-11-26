'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Zap, ShoppingBag, Sparkles, Star, ArrowRight } from 'lucide-react';
import { Product, ProductVariant } from '@/types';
import { formatDZD } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';
import Link from 'next/link';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export function QuickViewModal({ product, onClose }: QuickViewModalProps) {
  const { addItem, quickBuyNow } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedImgIdx, setSelectedImgIdx] = useState(0);

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] || null);
      setSelectedImgIdx(0);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const currentVariant = selectedVariant || product.variants[0];

  const handleAddToCart = () => {
    if (!currentVariant) return;
    addItem({
      product_id: product.id,
      name: product.name,
      brand: product.brand,
      slug: product.slug,
      image: product.images[0] || '',
      volume_ml: currentVariant.volume_ml,
      type: currentVariant.type,
      price: currentVariant.price,
      variant_id: currentVariant.id,
    });
    onClose();
  };

  const handleQuickBuy = () => {
    if (!currentVariant) return;
    quickBuyNow({
      product_id: product.id,
      name: product.name,
      brand: product.brand,
      slug: product.slug,
      image: product.images[0] || '',
      volume_ml: currentVariant.volume_ml,
      type: currentVariant.type,
      price: currentVariant.price,
      variant_id: currentVariant.id,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-lg flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl bg-[#0D0D0D] border border-[#D4AF37]/35 rounded-3xl overflow-hidden relative shadow-[0_25px_70px_rgba(0,0,0,0.95)]"
        >
          {/* CLOSE */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 text-white/70 hover:text-white rounded-full bg-black/60 hover:bg-black border border-white/10 transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* LEFT: IMAGE SHOWCASE */}
            <div className="relative aspect-square md:aspect-auto min-h-[320px] bg-black border-b md:border-b-0 md:border-r border-white/5 overflow-hidden">
              <img
                src={product.images[selectedImgIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />

              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full border border-[#D4AF37]/35 text-[11px] text-[#F3E5AB]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>100% Original Garanti</span>
              </div>

              {product.images.length > 1 && (
                <div className="absolute bottom-4 left-4 flex gap-2 z-10">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImgIdx(i)}
                      className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                        selectedImgIdx === i
                          ? 'border-[#D4AF37] scale-105'
                          : 'border-white/20 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT: DETAILS */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between pr-8">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                    {product.brand}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-[#D4AF37]">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="font-semibold text-white">{product.rating || '4.9'}</span>
                  </div>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                  {product.name}
                </h2>
                <div className="text-xs text-[#9A9A9A] mt-1 capitalize">
                  {product.concentration} &middot; {product.gender}
                </div>

                {/* PRICE */}
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#F3E5AB]">
                    {formatDZD(currentVariant?.price)}
                  </span>
                  {currentVariant?.old_price && (
                    <span className="text-sm line-through text-[#777]">
                      {formatDZD(currentVariant.old_price)}
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#9A9A9A] line-clamp-3 mt-3 leading-relaxed">
                  {product.description}
                </p>

                {/* OLFACTORY PYRAMID */}
                <div className="mt-4 p-3.5 bg-[#141414] rounded-2xl border border-white/5 space-y-2 text-xs">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">
                    <Sparkles className="w-3 h-3" /> Pyramide Olfactive
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    <div className="flex gap-2">
                      <span className="text-[#D4AF37] font-semibold w-12 flex-shrink-0">Tête :</span>
                      <span className="text-white/85">{product.olfactory_pyramid.top}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#D4AF37] font-semibold w-12 flex-shrink-0">Cœur :</span>
                      <span className="text-white/85">{product.olfactory_pyramid.heart}</span>
                    </div>
                    <div className="flex gap-2">
                      <span className="text-[#D4AF37] font-semibold w-12 flex-shrink-0">Fond :</span>
                      <span className="text-white/85">{product.olfactory_pyramid.base}</span>
                    </div>
                  </div>
                </div>

                {/* VARIANTS SELECTOR */}
                <div className="mt-4">
                  <span className="text-[11px] uppercase tracking-wider text-[#9A9A9A] block mb-2 font-semibold">
                    Format &amp; Flacon :
                  </span>
                  <div className="grid grid-cols-1 gap-2">
                    {product.variants.map((v) => {
                      const isSelected = currentVariant?.id === v.id;
                      return (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          className={`text-xs px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between ${
                            isSelected
                              ? 'bg-[#D4AF37]/15 text-white font-semibold border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                              : 'bg-[#161616] text-[#9A9A9A] border-white/10 hover:border-white/25 hover:text-white'
                          }`}
                        >
                          <span>
                            <strong className="text-white">{v.volume_ml}ml</strong> &middot; {v.type}
                          </span>
                          <span className="font-serif font-bold text-[#F3E5AB]">
                            {formatDZD(v.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleQuickBuy}
                    className="gold-button py-3.5 rounded-xl text-[11px] uppercase tracking-[0.15em] font-bold flex items-center justify-center gap-1.5 shadow-lg"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Commander COD</span>
                  </button>

                  <button
                    onClick={handleAddToCart}
                    className="gold-button-outline py-3.5 rounded-xl text-[11px] uppercase tracking-wider font-semibold flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Au Panier</span>
                  </button>
                </div>

                <Link
                  href={`/produit/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center justify-center gap-1.5 text-xs text-[#9A9A9A] hover:text-[#F3E5AB] transition-colors pt-1"
                >
                  <span>Voir la fiche complète &amp; calculateur wilaya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
