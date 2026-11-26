'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Truck,
  Sparkles,
  Zap,
  ShoppingBag,
  Star,
  Clock,
  MessageSquare,
  AlertCircle,
  ZoomIn,
  X,
  Droplets,
  Wind,
  Award,
} from 'lucide-react';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { getProductBySlug, getProducts } from '@/lib/store-data';
import { Product, ProductVariant } from '@/types';
import { formatDZD } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';
import { ALGERIA_WILAYAS } from '@/data/wilayas';
import { PerfumeCard } from '@/components/store/PerfumeCard';
import { QuickViewModal } from '@/components/store/QuickViewModal';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedWilayaCode, setSelectedWilayaCode] = useState('16'); // Alger default

  const { addItem, quickBuyNow } = useCart();

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setSelectedImageIdx(0);
    setQuantity(1);

    Promise.all([getProductBySlug(slug), getProducts()]).then(([res, allProds]) => {
      const catalog = allProds && allProds.length > 0 ? allProds : SEED_PRODUCTS;
      const found = res || SEED_PRODUCTS.find((p) => p.slug === slug) || null;

      setProduct(found);
      setSelectedVariant(found?.variants[0] || null);

      if (found) {
        const related = catalog
          .filter((p) => p.id !== found.id)
          .sort((a, b) => (a.gender === found.gender ? -1 : 1))
          .slice(0, 4);
        setRelatedProducts(related);
      }

      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#080808] text-[#D4AF37]">
        <div className="flex flex-col items-center gap-3">
          <Sparkles className="w-8 h-8 animate-spin" />
          <span className="text-xs uppercase tracking-[0.25em]">
            Chargement de la création olfactive...
          </span>
        </div>
      </div>
    );
  }

  if (!product || !selectedVariant) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#080808] text-white p-6 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-[#D4AF37]" />
        <h2 className="font-serif text-2xl font-bold">Parfum introuvable</h2>
        <p className="text-xs text-[#9A9A9A] max-w-sm">
          Le flacon que vous recherchez n&apos;est plus disponible ou a été déplacé.
        </p>
        <Link
          href="/catalogue"
          className="gold-button py-3 px-6 rounded-xl text-xs uppercase tracking-widest"
        >
          Retour au Catalogue
        </Link>
      </div>
    );
  }

  const selectedWilaya =
    ALGERIA_WILAYAS.find((w) => w.code === selectedWilayaCode) || ALGERIA_WILAYAS[15];

  const handleAddToCart = () => {
    addItem(
      {
        product_id: product.id,
        name: product.name,
        brand: product.brand,
        slug: product.slug,
        image: product.images[selectedImageIdx] || product.images[0] || '',
        volume_ml: selectedVariant.volume_ml,
        type: selectedVariant.type,
        price: selectedVariant.price,
        variant_id: selectedVariant.id,
      },
      quantity
    );
  };

  const handleQuickBuy = () => {
    quickBuyNow(
      {
        product_id: product.id,
        name: product.name,
        brand: product.brand,
        slug: product.slug,
        image: product.images[selectedImageIdx] || product.images[0] || '',
        volume_ml: selectedVariant.volume_ml,
        type: selectedVariant.type,
        price: selectedVariant.price,
        variant_id: selectedVariant.id,
      },
      quantity
    );
  };

  return (
    <div className="bg-[#080808] min-h-screen text-[#F8F8F8] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-28 md:pb-14">
      {/* BREADCRUMB */}
      <nav className="flex items-center gap-2 text-xs text-[#9A9A9A] mb-8">
        <Link href="/" className="hover:text-white transition-colors">
          Accueil
        </Link>
        <span className="text-white/25">/</span>
        <Link href="/catalogue" className="hover:text-white transition-colors">
          Catalogue
        </Link>
        <span className="text-white/25">/</span>
        <span className="text-[#D4AF37] font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* ================= LEFT: IMAGE GALLERY (5 COLS) ================= */}
        <div className="lg:col-span-5 space-y-4">
          <div className="sticky top-24 space-y-4">
            {/* MAIN ZOOM PREVIEW */}
            <div
              onClick={() => setLightboxOpen(true)}
              className="relative aspect-[4/5] bg-[#0D0D0D] rounded-3xl overflow-hidden border border-[#D4AF37]/30 shadow-[0_25px_70px_rgba(0,0,0,0.9)] group cursor-zoom-in"
            >
              <img
                src={product.images[selectedImageIdx] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

              {/* AUTHENTICITY STAMP */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/75 backdrop-blur-md px-3 py-1.5 rounded-full border border-[#D4AF37]/40 text-xs text-[#F3E5AB]">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span className="font-semibold uppercase tracking-wider text-[10px]">
                  100% Original &bull; Batch Vérifié
                </span>
              </div>

              {selectedVariant.old_price && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-[#EDD076] to-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                  -{formatDZD(selectedVariant.old_price - selectedVariant.price)}
                </div>
              )}

              <button
                type="button"
                aria-label="Agrandir l'image"
                className="absolute bottom-4 right-4 p-2.5 rounded-full bg-black/70 border border-white/15 text-white/80 group-hover:text-[#D4AF37] backdrop-blur-md transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {/* THUMBNAILS */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all ${
                      selectedImageIdx === idx
                        ? 'border-[#D4AF37] scale-105 shadow-md'
                        : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* TRUST PERKS */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 bg-[#111111] rounded-2xl border border-white/10 flex items-center gap-3">
                <Award className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <div className="text-xs">
                  <span className="text-white font-semibold block">Flacon Certifié</span>
                  <span className="text-[#9A9A9A] text-[10px]">Origine Europe Officielle</span>
                </div>
              </div>

              <div className="p-3.5 bg-[#111111] rounded-2xl border border-white/10 flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
                <div className="text-xs">
                  <span className="text-white font-semibold block">Expédition 24h</span>
                  <span className="text-[#9A9A9A] text-[10px]">Suivi Yalidine / ZR Express</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= RIGHT: PRODUCT DETAILS & PURCHASE (7 COLS) ================= */}
        <div className="lg:col-span-7 space-y-6">
          {/* BRAND & HEADER */}
          <div className="space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <Link
                href={`/catalogue?brand=${encodeURIComponent(product.brand)}`}
                className="text-xs uppercase tracking-[0.26em] text-[#D4AF37] font-bold hover:underline"
              >
                {product.brand}
              </Link>
              <div className="flex items-center gap-1.5 text-xs bg-[#141414] px-3 py-1 rounded-full border border-white/10">
                <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-current" />
                <span className="font-bold text-white">{product.rating || '4.95'}</span>
                <span className="text-[#9A9A9A]">({product.reviews_count || 24} avis)</span>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-[#9A9A9A]">
              <span className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-white font-medium">
                {product.concentration}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 capitalize">
                {product.gender}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#25D366]/10 border border-[#25D366]/25 text-[#25D366] font-medium">
                Disponible ({selectedVariant.stock_quantity} en stock)
              </span>
            </div>
          </div>

          {/* PRICING PANEL */}
          <div className="p-5 bg-gradient-to-r from-[#141414] to-[#101010] border border-[#D4AF37]/35 rounded-2xl flex flex-wrap items-center justify-between gap-4 shadow-lg">
            <div>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A9A9A] block">
                Prix Boutique (DZD) &bull; {selectedVariant.type}
              </span>
              <div className="flex items-baseline gap-3 mt-1">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-[#F3E5AB]">
                  {formatDZD(selectedVariant.price)}
                </span>
                {selectedVariant.old_price && (
                  <span className="text-sm line-through text-[#777]">
                    {formatDZD(selectedVariant.old_price)}
                  </span>
                )}
              </div>
            </div>

            <div className="text-right">
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#25D366] font-semibold bg-[#25D366]/10 px-3.5 py-1.5 rounded-full border border-[#25D366]/30">
                <ShieldCheck className="w-3.5 h-3.5" /> Paiement à la livraison (COD)
              </span>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="space-y-2">
            <h3 className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-bold">
              L&apos;Inspiration du Parfumeur
            </h3>
            <p className="text-xs sm:text-sm text-[#B0B0B0] leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* PERFORMANCE BARS (TENUE & SILLAGE) */}
          <div className="grid grid-cols-2 gap-4 p-4 rounded-2xl bg-[#101010] border border-white/10">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-[#9A9A9A]">
                  <Droplets className="w-3.5 h-3.5 text-[#D4AF37]" /> Tenue sur peau
                </span>
                <span className="text-white font-semibold">10h - 14h+</span>
              </div>
              <div className="h-1.5 bg-black rounded-full overflow-hidden">
                <div className="h-full w-[92%] bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] rounded-full" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-[#9A9A9A]">
                  <Wind className="w-3.5 h-3.5 text-[#D4AF37]" /> Sillage &amp; Projection
                </span>
                <span className="text-white font-semibold">Puissant</span>
              </div>
              <div className="h-1.5 bg-black rounded-full overflow-hidden">
                <div className="h-full w-[88%] bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] rounded-full" />
              </div>
            </div>
          </div>

          {/* OLFACTORY PYRAMID */}
          <div className="p-5 bg-[#101010] rounded-2xl border border-white/10 space-y-4">
            <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4" /> Architecture Olfactive
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 bg-[#161616] rounded-xl border border-white/5">
                <span className="text-[#D4AF37] font-bold block text-[10px] uppercase tracking-[0.18em] mb-1.5">
                  01 &middot; Notes de Tête
                </span>
                <span className="text-white/90 leading-relaxed">
                  {product.olfactory_pyramid.top}
                </span>
              </div>

              <div className="p-3.5 bg-[#161616] rounded-xl border border-white/5">
                <span className="text-[#D4AF37] font-bold block text-[10px] uppercase tracking-[0.18em] mb-1.5">
                  02 &middot; Notes de Cœur
                </span>
                <span className="text-white/90 leading-relaxed">
                  {product.olfactory_pyramid.heart}
                </span>
              </div>

              <div className="p-3.5 bg-[#161616] rounded-xl border border-white/5">
                <span className="text-[#D4AF37] font-bold block text-[10px] uppercase tracking-[0.18em] mb-1.5">
                  03 &middot; Notes de Fond
                </span>
                <span className="text-white/90 leading-relaxed">
                  {product.olfactory_pyramid.base}
                </span>
              </div>
            </div>
          </div>

          {/* VARIANT SELECTION */}
          <div className="space-y-2.5">
            <label className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-bold block">
              Choisir le Format &amp; Conditionnement :
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.variants.map((v) => {
                const isSelected = selectedVariant.id === v.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex justify-between items-center ${
                      isSelected
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white shadow-[0_0_20px_rgba(212,175,55,0.16)]'
                        : 'bg-[#121212] border-white/10 text-white/75 hover:border-white/30'
                    }`}
                  >
                    <div className="pr-2">
                      <span className="font-semibold text-xs text-white block">
                        {v.volume_ml}ml &middot; {v.type}
                      </span>
                      <span className="text-[10px] text-[#9A9A9A] mt-0.5 block">
                        {v.stock_quantity <= 3
                          ? `Derniers ${v.stock_quantity} flacons`
                          : `Stock : ${v.stock_quantity} unités`}
                      </span>
                    </div>
                    <span className="font-serif text-sm font-bold text-[#F3E5AB] flex-shrink-0">
                      {formatDZD(v.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* QUANTITY & PURCHASE CTAs */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              {/* QUANTITY */}
              <div className="flex items-center border border-white/15 rounded-xl bg-[#131313] px-2 py-2 flex-shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-white/60 hover:text-white px-2.5 font-bold"
                >
                  -
                </button>
                <span className="px-3 text-sm font-semibold text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-white/60 hover:text-white px-2.5 font-bold"
                >
                  +
                </button>
              </div>

              {/* 1-CLICK COD CHECKOUT */}
              <button
                onClick={handleQuickBuy}
                className="flex-1 gold-button py-4 px-4 rounded-xl text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 shadow-xl"
              >
                <Zap className="w-4 h-4" />
                <span>Commander en 1 Clic (COD)</span>
              </button>

              {/* ADD TO CART */}
              <button
                onClick={handleAddToCart}
                className="gold-button-outline py-4 px-5 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2"
                title="Ajouter au Panier"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Panier</span>
              </button>
            </div>

            {/* WHATSAPP ADVICE BUTTON */}
            <a
              href={`https://wa.me/213555123456?text=${encodeURIComponent(
                `Bonjour Redouane, je suis intéressé par le parfum ${product.brand} - ${product.name} (${selectedVariant.volume_ml}ml). Est-il disponible immédiatement pour envoi ?`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#151515] hover:bg-[#1D1D1D] border border-[#25D366]/35 text-[#25D366] py-3.5 rounded-xl text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Demander Conseil / Photo Réelle sur WhatsApp</span>
            </a>
          </div>

          {/* WILAYA SHIPPING ESTIMATOR */}
          <div className="p-5 bg-[#101010] border border-white/10 rounded-2xl space-y-3">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold flex items-center gap-2">
                <Truck className="w-4 h-4" /> Estimation Livraison
              </span>
              <select
                value={selectedWilayaCode}
                onChange={(e) => setSelectedWilayaCode(e.target.value)}
                className="bg-[#181818] border border-white/15 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
              >
                {ALGERIA_WILAYAS.map((w) => (
                  <option key={w.code} value={w.code} className="bg-[#181818] text-white">
                    {w.code} - {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-white/5 text-xs">
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-black/40">
                <span className="text-white/70">Domicile ({selectedWilaya.estimated_days})</span>
                <span className="font-bold text-[#F3E5AB]">
                  {selectedWilayaCode === '16' && selectedVariant.price * quantity >= 30000
                    ? 'GRATUITE'
                    : formatDZD(selectedWilaya.home_price)}
                </span>
              </div>
              <div className="flex justify-between items-center p-2.5 rounded-xl bg-black/40">
                <span className="text-white/70">Stop-Desk ({selectedWilaya.estimated_days})</span>
                <span className="font-bold text-[#D4AF37]">
                  {formatDZD(selectedWilaya.stopdesk_price)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RELATED PERFUMES ("DANS LE MÊME SILLAGE") */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-14 border-t border-white/10">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                Suggestions de Redouane
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-white font-bold mt-1">
                Dans le Même Sillage d&apos;Exception
              </h2>
            </div>
            <Link href="/catalogue" className="text-xs text-[#D4AF37] hover:underline">
              Tout voir &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <PerfumeCard
                key={rel.id}
                product={rel}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        </section>
      )}

      {/* STICKY MOBILE QUICK-BUY BAR */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B0B0B]/95 backdrop-blur-xl border-t border-[#D4AF37]/30 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-10px_30px_rgba(0,0,0,0.85)]">
        <div className="min-w-0">
          <span className="text-[10px] text-[#9A9A9A] block truncate">
            {selectedVariant.volume_ml}ml &middot; {product.name}
          </span>
          <span className="font-serif text-lg font-bold text-[#F3E5AB]">
            {formatDZD(selectedVariant.price * quantity)}
          </span>
        </div>

        <button
          onClick={handleQuickBuy}
          className="gold-button py-3 px-5 rounded-xl text-[11px] uppercase tracking-widest flex items-center gap-1.5 flex-shrink-0"
        >
          <Zap className="w-3.5 h-3.5" />
          <span>Commander COD</span>
        </button>
      </div>

      {/* IMAGE ZOOM LIGHTBOX */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-[#D4AF37] hover:text-black transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={product.name}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain border border-[#D4AF37]/30 shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* QUICK VIEW MODAL */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
