'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag, Zap, ShieldCheck, Eye, Star } from 'lucide-react';
import { Product, ProductVariant } from '@/types';
import { formatDZD } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';

interface PerfumeCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function PerfumeCard({ product, onQuickView }: PerfumeCardProps) {
  const { addItem, quickBuyNow } = useCart();

  // Active selected variant (default to first variant)
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || {
      id: 1,
      volume_ml: 100,
      type: 'Flacon Boîte Scellée',
      price: 28000,
      stock_quantity: 5,
    }
  );

  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      product_id: product.id,
      name: product.name,
      brand: product.brand,
      slug: product.slug,
      image: product.images[0] || '',
      volume_ml: selectedVariant.volume_ml,
      type: selectedVariant.type,
      price: selectedVariant.price,
      variant_id: selectedVariant.id,
    });
  };

  const handleQuickBuy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    quickBuyNow({
      product_id: product.id,
      name: product.name,
      brand: product.brand,
      slug: product.slug,
      image: product.images[0] || '',
      volume_ml: selectedVariant.volume_ml,
      type: selectedVariant.type,
      price: selectedVariant.price,
      variant_id: selectedVariant.id,
    });
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-[#111111] border border-white/10 hover:border-[#D4AF37]/45 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between hover:shadow-[0_10px_30px_rgba(0,0,0,0.8),0_0_20px_rgba(212,175,55,0.15)]"
    >
      {/* CARD TOP / VISUAL CONTAINER */}
      <div className="relative aspect-[4/5] bg-[#0A0A0A] overflow-hidden">
        {/* BADGES */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {product.is_featured && (
            <span className="bg-[#D4AF37] text-[#080808] text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full shadow-md">
              Coup de Cœur
            </span>
          )}
          {product.is_new_arrival && (
            <span className="bg-[#181818]/90 border border-white/20 text-[#F8F8F8] text-[9px] font-medium uppercase tracking-widest px-2.5 py-0.5 rounded-full backdrop-blur-sm">
              Nouveau
            </span>
          )}
        </div>

        {/* AUTHENTICITY SEAL */}
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-full border border-[#D4AF37]/30 text-[9px] text-[#D4AF37]">
          <ShieldCheck className="w-3 h-3" />
          <span>100% Original</span>
        </div>

        {/* IMAGE WITH ZOOM ON HOVER */}
        <Link href={`/produit/${product.slug}`} className="block w-full h-full">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-108"
          />
        </Link>

        {/* QUICK VIEW FLOATING BUTTON */}
        {onQuickView && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            className="absolute bottom-3 right-3 z-10 p-2.5 rounded-full bg-black/70 hover:bg-[#D4AF37] text-white hover:text-black border border-white/20 hover:border-transparent transition-all backdrop-blur-sm opacity-0 group-hover:opacity-100"
            title="Aperçu rapide"
          >
            <Eye className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* CARD BODY CONTENT */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* BRAND & CONCENTRATION */}
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#D4AF37] font-semibold mb-1">
            <span>{product.brand}</span>
            <span className="text-[#9A9A9A] font-normal tracking-normal text-[10px]">
              {product.gender}
            </span>
          </div>

          {/* PERFUME TITLE */}
          <Link href={`/produit/${product.slug}`} className="block group-hover:text-[#D4AF37] transition-colors">
            <h3 className="font-serif text-base sm:text-lg text-white font-medium line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <span className="text-xs text-[#9A9A9A] block mt-0.5">
            {product.concentration}
          </span>

          {/* VARIANT SELECTION PILLS */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.variants.map((v) => {
              const isSelected = selectedVariant.id === v.id;
              return (
                <button
                  key={v.id}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedVariant(v);
                  }}
                  className={`text-[10px] px-2.5 py-1 rounded-md border transition-all ${
                    isSelected
                      ? 'bg-[#D4AF37] text-black font-bold border-[#D4AF37]'
                      : 'bg-[#181818] text-[#9A9A9A] border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {v.volume_ml}ml {v.type.includes('Tester') ? '(Tester)' : v.type.includes('Décant') ? '(Décant)' : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* PRICING & ACTIONS */}
        <div className="pt-2 border-t border-white/5">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-xs text-[#9A9A9A] block text-[10px] uppercase tracking-wider">
                Prix Total (DZD)
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-lg sm:text-xl font-bold text-[#F3E5AB]">
                  {formatDZD(selectedVariant.price)}
                </span>
                {selectedVariant.old_price && (
                  <span className="text-xs line-through text-[#9A9A9A]">
                    {formatDZD(selectedVariant.old_price)}
                  </span>
                )}
              </div>
            </div>

            {/* RATING */}
            <div className="flex items-center gap-1 text-[11px] text-[#D4AF37]">
              <Star className="w-3 h-3 fill-current" />
              <span>{product.rating || '4.9'}</span>
            </div>
          </div>

          {/* DUAL ACTION BUTTONS */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleQuickBuy}
              className="gold-button py-2.5 px-2 rounded-xl text-[11px] uppercase tracking-widest font-bold flex items-center justify-center gap-1 shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Commander</span>
            </button>

            <button
              onClick={handleAddToCart}
              className="gold-button-outline py-2.5 px-2 rounded-xl text-[11px] uppercase tracking-wider font-semibold flex items-center justify-center gap-1.5"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Panier</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

