'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Truck, 
  Sparkles, 
  Zap, 
  ShoppingBag, 
  ArrowLeft, 
  Star, 
  Check, 
  Clock, 
  Flame, 
  MessageSquare,
  AlertCircle
} from 'lucide-react';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { getProductBySlug } from '@/lib/store-data';
import { Product, ProductVariant } from '@/types';
import { formatDZD } from '@/lib/utils';
import { useCart } from '@/lib/cart-context';
import { ALGERIA_WILAYAS } from '@/data/wilayas';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedWilayaCode, setSelectedWilayaCode] = useState('16'); // Alger default

  const { addItem, quickBuyNow } = useCart();

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    getProductBySlug(slug).then((res) => {
      if (res) {
        setProduct(res);
        setSelectedVariant(res.variants[0] || null);
      } else {
        // Fallback to local search in SEED_PRODUCTS
        const fallback = SEED_PRODUCTS.find((p) => p.slug === slug);
        if (fallback) {
          setProduct(fallback);
          setSelectedVariant(fallback.variants[0] || null);
        }
      }
      setLoading(false);
    });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#080808] text-[#D4AF37]">
        <div className="flex flex-col items-center gap-3">
          <Sparkles className="w-8 h-8 animate-spin" />
          <span className="text-xs uppercase tracking-widest">Chargement de la création olfactive...</span>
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
        <Link href="/catalogue" className="gold-button py-3 px-6 rounded-xl text-xs uppercase tracking-widest font-semibold">
          Retour au Catalogue
        </Link>
      </div>
    );
  }

  const selectedWilaya = ALGERIA_WILAYAS.find((w) => w.code === selectedWilayaCode) || ALGERIA_WILAYAS[15];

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
    <div className="bg-[#080808] min-h-screen text-[#F8F8F8] py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* BREADCRUMB */}
      <div className="flex items-center gap-2 text-xs text-[#9A9A9A] mb-8">
        <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
        <span>/</span>
        <Link href="/catalogue" className="hover:text-white transition-colors">Catalogue</Link>
        <span>/</span>
        <span className="text-[#D4AF37] font-medium truncate">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* ================= LEFT: IMAGE GALLERY ================= */}
        <div className="space-y-4">
          {/* MAIN ZOOM PREVIEW */}
          <div className="relative aspect-[4/5] bg-[#0E0E0E] rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl group">
            <img
              src={product.images[selectedImageIdx] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
            />

            {/* FLOATING AUTHENTICITY STAMP */}
            <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-black/75 backdrop-blur-md px-3 py-1 rounded-full border border-[#D4AF37]/40 text-xs text-[#F3E5AB]">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span className="font-semibold uppercase tracking-wider text-[10px]">
                100% Original &bull; Batch Vérifié
              </span>
            </div>

            {selectedVariant.old_price && (
              <div className="absolute top-4 right-4 bg-[#D4AF37] text-black text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                Économisez {formatDZD(selectedVariant.old_price - selectedVariant.price)}
              </div>
            )}
          </div>

          {/* THUMBNAILS */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIdx(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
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
          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
            <div className="p-3 bg-[#111111] rounded-xl border border-white/5 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
              <div className="text-xs">
                <span className="text-white font-medium block">Emballage Scellé</span>
                <span className="text-[#9A9A9A] text-[10px]">Origine Europe Officielle</span>
              </div>
            </div>

            <div className="p-3 bg-[#111111] rounded-xl border border-white/5 flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#D4AF37] flex-shrink-0" />
              <div className="text-xs">
                <span className="text-white font-medium block">Expédition Sous 24h</span>
                <span className="text-[#9A9A9A] text-[10px]">Numéro de suivi direct</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= RIGHT: PRODUCT DETAILS & PURCHASE ================= */}
        <div className="space-y-6">
          {/* BRAND & CATEGORY */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                {product.brand}
              </span>
              <div className="flex items-center gap-1 text-xs text-[#D4AF37]">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-bold text-white">{product.rating || '4.95'}</span>
                <span className="text-[#9A9A9A]">({product.reviews_count || 24} avis certifiés)</span>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-1">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-2 text-xs text-[#9A9A9A]">
              <span className="px-2.5 py-0.5 rounded bg-white/5 border border-white/10 text-white font-medium">
                {product.concentration}
              </span>
              <span>&middot;</span>
              <span className="capitalize">{product.gender}</span>
              <span>&middot;</span>
              <span className="text-[#D4AF37]">En Stock &amp; Disponible</span>
            </div>
          </div>

          {/* PRICING */}
          <div className="p-4 bg-[#111111] border border-[#D4AF37]/30 rounded-2xl flex items-baseline justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#9A9A9A] block">
                Prix Total Garanti (DZD)
              </span>
              <div className="flex items-baseline gap-3 mt-0.5">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-[#F3E5AB]">
                  {formatDZD(selectedVariant.price)}
                </span>
                {selectedVariant.old_price && (
                  <span className="text-sm line-through text-[#9A9A9A]">
                    {formatDZD(selectedVariant.old_price)}
                  </span>
                )}
              </div>
            </div>

            <span className="text-[11px] text-[#25D366] font-medium bg-[#25D366]/10 px-3 py-1 rounded-full border border-[#25D366]/30">
              Paiement à la livraison
            </span>
          </div>

          {/* DESCRIPTION */}
          <div>
            <h3 className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold mb-2">
              L&apos;Inspiration du Parfumeur
            </h3>
            <p className="text-xs sm:text-sm text-[#9A9A9A] leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* OLFACTORY PYRAMID */}
          <div className="p-4 bg-[#121212] rounded-2xl border border-white/5 space-y-3">
            <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-bold block flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> Pyramide Olfactive
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                <span className="text-[#D4AF37] font-semibold block text-[11px] uppercase tracking-wider mb-1">
                  Notes de Tête
                </span>
                <span className="text-white/80">{product.olfactory_pyramid.top}</span>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                <span className="text-[#D4AF37] font-semibold block text-[11px] uppercase tracking-wider mb-1">
                  Notes de Cœur
                </span>
                <span className="text-white/80">{product.olfactory_pyramid.heart}</span>
              </div>

              <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                <span className="text-[#D4AF37] font-semibold block text-[11px] uppercase tracking-wider mb-1">
                  Notes de Fond
                </span>
                <span className="text-white/80">{product.olfactory_pyramid.base}</span>
              </div>
            </div>
          </div>

          {/* VARIANT SELECTION (VOLUMES & TESTERS) */}
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block">
              Format &amp; Conditionnement :
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {product.variants.map((v) => {
                const isSelected = selectedVariant.id === v.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`p-3 rounded-xl border text-left transition-all flex justify-between items-center ${
                      isSelected
                        ? 'bg-[#D4AF37]/15 border-[#D4AF37] text-white shadow-md'
                        : 'bg-[#141414] border-white/10 text-white/70 hover:border-white/30'
                    }`}
                  >
                    <div>
                      <span className="font-semibold text-xs text-white block">
                        {v.volume_ml}ml &middot; {v.type}
                      </span>
                      <span className="text-[10px] text-[#9A9A9A]">
                        Stock disponible : {v.stock_quantity} flacons
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#F3E5AB]">
                      {formatDZD(v.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* QUANTITY & ACTIONS */}
          <div className="space-y-4 pt-2">
            <div className="flex gap-3">
              {/* QUANTITY */}
              <div className="flex items-center border border-white/15 rounded-xl bg-[#141414] px-3 py-2 flex-shrink-0">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-white/60 hover:text-white px-2 font-bold"
                >
                  -
                </button>
                <span className="px-3 text-sm font-semibold text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-white/60 hover:text-white px-2 font-bold"
                >
                  +
                </button>
              </div>

              {/* 1-CLICK COD CHECKOUT */}
              <button
                onClick={handleQuickBuy}
                className="flex-1 gold-button py-3.5 px-4 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 shadow-xl hover:scale-[1.01] active:scale-[0.99] transition-transform"
              >
                <Zap className="w-4 h-4" />
                <span>Commander en 1 Clic (COD)</span>
              </button>

              {/* ADD TO CART */}
              <button
                onClick={handleAddToCart}
                className="gold-button-outline py-3.5 px-5 rounded-xl text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2"
                title="Ajouter au Panier"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="hidden sm:inline">Ajouter</span>
              </button>
            </div>

            {/* WHATSAPP ADVICE BUTTON */}
            <a
              href={`https://wa.me/213555123456?text=${encodeURIComponent(
                `Bonjour Redouane, je suis intéressé par le parfum ${product.brand} - ${product.name} (${selectedVariant.volume_ml}ml). Est-il disponible immédiatement pour envoi ?`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#1A1A1A] hover:bg-[#222222] border border-[#25D366]/40 text-[#25D366] py-3 rounded-xl text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Demander conseil à Redouane sur WhatsApp</span>
            </a>
          </div>

          {/* WILAYA SHIPPING ESTIMATOR FOR THIS PRODUCT */}
          <div className="p-4 bg-[#101010] border border-white/5 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider text-[#9A9A9A] font-semibold flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#D4AF37]" /> Estimation Livraison
              </span>
              <select
                value={selectedWilayaCode}
                onChange={(e) => setSelectedWilayaCode(e.target.value)}
                className="bg-[#181818] border border-white/10 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none"
              >
                {ALGERIA_WILAYAS.map((w) => (
                  <option key={w.code} value={w.code} className="bg-[#181818] text-white">
                    {w.code} - {w.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex justify-between items-center text-xs pt-1 border-t border-white/5">
              <span className="text-white/70">
                Livraison à domicile ({selectedWilaya.estimated_days}) :
              </span>
              <span className="font-semibold text-[#F3E5AB]">
                {selectedWilayaCode === '16' && selectedVariant.price * quantity >= 30000
                  ? 'GRATUITE'
                  : formatDZD(selectedWilaya.home_price)}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-white/70">
                Point Relais / Stop-Desk ({selectedWilaya.estimated_days}) :
              </span>
              <span className="font-semibold text-[#D4AF37]">
                {formatDZD(selectedWilaya.stopdesk_price)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

