'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldCheck, Zap, ShoppingBag, ArrowRight } from 'lucide-react';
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
      <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="w-full max-w-3xl bg-[#0F0F0F] border border-[#D4AF37]/35 rounded-2xl overflow-hidden relative shadow-2xl"
        >
          {/* CLOSE */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 text-white/60 hover:text-white rounded-full bg-black/40 hover:bg-black/80"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            {/* IMAGE PREVIEW */}
            <div className="relative aspect-square md:aspect-auto bg-black border-r border-white/5 overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full border border-[#D4AF37]/30 text-xs text-[#D4AF37]">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Original Garanti</span>
              </div>
            </div>

            {/* DETAILS */}
            <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                  {product.brand}
                </span>
                <h2 className="font-serif text-2xl font-bold text-white mt-1">
                  {product.name}
                </h2>
                <div className="text-xs text-[#9A9A9A] mt-1">
                  {product.concentration} &middot; {product.gender}
                </div>

                {/* PRICE */}
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-serif text-2xl font-bold text-[#F3E5AB]">
                    {formatDZD(currentVariant?.price)}
                  </span>
                  {currentVariant?.old_price && (
                    <span className="text-sm line-through text-[#9A9A9A]">
                      {formatDZD(currentVariant.old_price)}
                    </span>
                  )}
                </div>

                <p className="text-xs text-[#9A9A9A] line-clamp-3 mt-3 leading-relaxed">
                  {product.description}
                </p>

                {/* OLFACTORY PYRAMID */}
                <div className="mt-4 p-3 bg-[#161616] rounded-xl border border-white/5 space-y-1.5 text-xs">
                  <div className="text-[10px] uppercase tracking-wider text-[#D4AF37] font-bold">
                    Pyramide Olfactive
                  </div>
                  <div>
                    <span className="text-white/60">Tête : </span>
                    <span className="text-white/90">{product.olfactory_pyramid.top}</span>
                  </div>
                  <div>
                    <span className="text-white/60">Cœur : </span>
                    <span className="text-white/90">{product.olfactory_pyramid.heart}</span>
                  </div>
                  <div>
                    <span className="text-white/60">Fond : </span>
                    <span className="text-white/90">{product.olfactory_pyramid.base}</span>
                  </div>
                </div>

                {/* VARIANTS SELECTOR */}
                <div className="mt-4">
                  <span className="text-xs text-[#9A9A9A] block mb-2 font-medium">
                    Sélectionner le format :
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {product.variants.map((v) => {
                      const isSelected = (currentVariant?.id === v.id);
                      return (
                        <button
                          key={v.id}
                          onClick={() => setSelectedVariant(v)}
                          className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                            isSelected
                              ? 'bg-[#D4AF37] text-black font-bold border-[#D4AF37]'
                              : 'bg-[#181818] text-[#9A9A9A] border-white/10 hover:text-white'
                          }`}
                        >
                          {v.volume_ml}ml - {v.type} ({formatDZD(v.price)})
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
                    className="gold-button py-3 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-1.5 shadow-lg"
                  >
                    <Zap className="w-4 h-4" />
                    <span>Commander COD</span>
                  </button>

                  <button
                    onClick={handleAddToCart}
                    className="gold-button-outline py-3 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-1.5"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Ajouter au Panier</span>
                  </button>
                </div>

                <Link
                  href={`/produit/${product.slug}`}
                  onClick={onClose}
                  className="block text-center text-xs text-[#9A9A9A] hover:text-[#D4AF37] transition-colors"
                >
                  Voir la fiche produit complète &rarr;
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

