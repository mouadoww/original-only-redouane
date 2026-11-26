'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShoppingBag, Zap, ShieldCheck, Eye, Star, Check, Sparkles } from 'lucide-react';
import { Product, ProductVariant } from '@/types';
import { formatDZD } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';

interface PerfumeCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function PerfumeCard({ product, onQuickView }: PerfumeCardProps) {
  const { addItem, quickBuyNow } = useCart();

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
  const [justAdded, setJustAdded] = useState(false);

  const hasSecondImage = Boolean(product.images[1]);
  const discountPercent =
    selectedVariant.old_price && selectedVariant.old_price > selectedVariant.price
      ? Math.round(
          ((selectedVariant.old_price - selectedVariant.price) / selectedVariant.old_price) * 100
        )
      : null;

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
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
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
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-gradient-to-b from-[#131313] to-[#0B0B0B] border border-white/10 hover:border-[#D4AF37]/50 rounded-2xl overflow-hidden transition-all duration-500 flex flex-col justify-between hover:shadow-[0_18px_40px_-10px_rgba(0,0,0,0.9),0_0_24px_rgba(212,175,55,0.14)]"
    >
      {/* CARD TOP / VISUAL SHOWCASE */}
      <div className="relative aspect-[4/5] bg-[#090909] overflow-hidden">
        {/* TOP LEFT BADGES */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-1.5">
          {product.is_featured && (
            <span className="inline-flex items-center gap-1 bg-gradient-to-r from-[#EDD076] to-[#D4AF37] text-[#080808] text-[9px] font-bold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full shadow-lg">
              <Sparkles className="w-2.5 h-2.5" /> Signature
            </span>
          )}
          {product.is_new_arrival && !product.is_featured && (
            <span className="bg-[#141414]/90 border border-white/20 text-[#F8F8F8] text-[9px] font-semibold uppercase tracking-[0.16em] px-2.5 py-1 rounded-full backdrop-blur-md">
              Nouveau
            </span>
          )}
          {discountPercent && (
            <span className="bg-black/80 border border-[#D4AF37]/40 text-[#F3E5AB] text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full backdrop-blur-md w-fit">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* TOP RIGHT AUTHENTICITY SEAL */}
        <div className="absolute top-3 right-3 z-20 flex items-center gap-1 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#D4AF37]/30 text-[9px] text-[#F3E5AB] tracking-wide">
          <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
          <span>100% Original</span>
        </div>

        {/* IMAGE GALLERY WITH CROSSFADE & ZOOM */}
        <Link href={`/produit/${product.slug}`} className="block w-full h-full relative">
          <img
            src={product.images[0]}
            alt={`${product.brand} ${product.name}`}
            className={`w-full h-full object-cover object-center transition-all duration-700 ease-out ${
              isHovered && hasSecondImage ? 'opacity-0 scale-105' : 'opacity-100 group-hover:scale-105'
            }`}
          />
          {hasSecondImage && (
            <img
              src={product.images[1]}
              alt={`${product.brand} ${product.name} détail`}
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 ease-out ${
                isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          )}

          {/* SUBTLE BOTTOM VIGNETTE */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/50 to-transparent pointer-events-none" />
        </Link>

        {/* SCENT NOTES PREVIEW BAR AT BOTTOM OF IMAGE */}
        <div className="absolute bottom-3 left-3 right-12 z-20 pointer-events-none">
          <p className="text-[10px] text-white/75 truncate tracking-wide bg-black/55 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 w-fit max-w-full">
            {product.olfactory_pyramid.top.split(',')[0]} &middot;{' '}
            {product.olfactory_pyramid.base.split(',')[0]}
          </p>
        </div>

        {/* QUICK VIEW FLOATING BUTTON */}
        {onQuickView && (
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onQuickView(product);
            }}
            className="absolute bottom-3 right-3 z-20 p-2 rounded-full bg-black/75 hover:bg-[#D4AF37] text-white hover:text-black border border-white/20 hover:border-transparent transition-all duration-300 backdrop-blur-md md:opacity-0 md:translate-y-1 md:group-hover:opacity-100 md:group-hover:translate-y-0 shadow-lg"
            title="Aperçu rapide"
            aria-label="Aperçu rapide"
          >
            <Eye className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* CARD BODY CONTENT */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* BRAND & GENDER */}
          <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] font-bold mb-1">
            <span className="truncate">{product.brand}</span>
            <span className="text-[#9A9A9A] font-medium tracking-wider text-[9px] px-1.5 py-0.5 rounded bg-white/[0.04] capitalize flex-shrink-0">
              {product.gender}
            </span>
          </div>

          {/* PERFUME TITLE */}
          <Link
            href={`/produit/${product.slug}`}
            className="block group-hover:text-[#F3E5AB] transition-colors"
          >
            <h3 className="font-serif text-base sm:text-lg text-white font-semibold line-clamp-1 tracking-wide">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-center justify-between mt-0.5">
            <span className="text-[11px] text-[#9A9A9A]">{product.concentration}</span>
            {selectedVariant.stock_quantity > 0 && selectedVariant.stock_quantity <= 3 && (
              <span className="text-[10px] text-amber-400 font-medium">
                Plus que {selectedVariant.stock_quantity} en stock
              </span>
            )}
          </div>

          {/* VARIANT SELECTION PILLS */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {product.variants.map((v) => {
              const isSelected = selectedVariant.id === v.id;
              const shortType = v.type.includes('Tester')
                ? 'Tester'
                : v.type.includes('Décant')
                ? 'Décant'
                : '';
              return (
                <button
                  key={v.id}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedVariant(v);
                  }}
                  className={`text-[10px] px-2.5 py-1 rounded-lg border transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#D4AF37] text-[#080808] font-bold border-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.3)]'
                      : 'bg-[#171717] text-[#9A9A9A] border-white/10 hover:border-[#D4AF37]/40 hover:text-white'
                  }`}
                >
                  {v.volume_ml}ml{shortType ? ` · ${shortType}` : ''}
                </button>
              );
            })}
          </div>
        </div>

        {/* PRICING & DUAL ACTIONS */}
        <div className="pt-3 border-t border-white/[0.06] space-y-3">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[9px] text-[#9A9A9A] block uppercase tracking-[0.18em]">
                {selectedVariant.type}
              </span>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="font-serif text-lg sm:text-xl font-bold text-[#F3E5AB]">
                  {formatDZD(selectedVariant.price)}
                </span>
                {selectedVariant.old_price && (
                  <span className="text-[11px] line-through text-[#777]">
                    {formatDZD(selectedVariant.old_price)}
                  </span>
                )}
              </div>
            </div>

            {/* RATING */}
            <div className="flex items-center gap-1 text-[11px] text-[#D4AF37] bg-[#D4AF37]/10 px-2 py-0.5 rounded-full border border-[#D4AF37]/20">
              <Star className="w-3 h-3 fill-current" />
              <span className="font-semibold text-white">{product.rating || '4.9'}</span>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="grid grid-cols-5 gap-2">
            <button
              onClick={handleQuickBuy}
              className="col-span-3 gold-button py-2.5 px-3 rounded-xl text-[10px] sm:text-[11px] uppercase tracking-[0.14em] font-bold flex items-center justify-center gap-1.5 shadow-md"
            >
              <Zap className="w-3.5 h-3.5 flex-shrink-0" />
              <span>Commander</span>
            </button>

            <button
              onClick={handleAddToCart}
              className={`col-span-2 py-2.5 px-2 rounded-xl text-[10px] sm:text-[11px] uppercase tracking-wider font-semibold flex items-center justify-center gap-1.5 transition-all ${
                justAdded
                  ? 'bg-[#25D366]/15 border border-[#25D366]/50 text-[#25D366]'
                  : 'gold-button-outline'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Ajouté</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Panier</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
