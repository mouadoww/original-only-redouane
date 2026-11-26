'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Truck,
  Banknote,
  Sparkles,
  ArrowRight,
  Flame,
  Crown,
  MapPin,
  CheckCircle,
  Star,
  MessageSquare,
  Zap,
  Award,
  Quote,
} from 'lucide-react';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { ALGERIA_WILAYAS } from '@/data/wilayas';
import { PerfumeCard } from '@/components/store/PerfumeCard';
import { QuickViewModal } from '@/components/store/QuickViewModal';
import { Product } from '@/types';
import { formatDZD } from '@/lib/utils';
import { getProducts } from '@/lib/store-data';
import { useCart } from '@/lib/cart-context';

export default function HomePage() {
  const { quickBuyNow } = useCart();
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedCalcWilaya, setSelectedCalcWilaya] = useState('16'); // Alger default
  const [heroShowcaseIdx, setHeroShowcaseIdx] = useState(0);

  useEffect(() => {
    getProducts().then((res) => {
      if (res && res.length > 0) setProducts(res);
    });
  }, []);

  const featuredProducts = products.filter((p) => p.is_featured);
  const newArrivals = products.filter((p) => p.is_new_arrival);
  const heroSpotlightList = (featuredProducts.length >= 3 ? featuredProducts : products).slice(0, 3);
  const activeHeroPerfume = heroSpotlightList[heroShowcaseIdx] || products[0];

  // Auto-cycle hero spotlight every 6 seconds
  useEffect(() => {
    if (heroSpotlightList.length <= 1) return;
    const timer = setInterval(() => {
      setHeroShowcaseIdx((prev) => (prev + 1) % heroSpotlightList.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSpotlightList.length]);

  const calcWilayaObj =
    ALGERIA_WILAYAS.find((w) => w.code === selectedCalcWilaya) || ALGERIA_WILAYAS[15];

  const luxuryHouses = [
    { name: 'XERJOFF', slug: 'Xerjoff' },
    { name: 'MAISON FRANCIS KURKDJIAN', slug: 'Maison Francis Kurkdjian' },
    { name: 'CREED', slug: 'Creed' },
    { name: 'TOM FORD', slug: 'Tom Ford' },
    { name: 'INITIO', slug: 'Initio Parfums Privés' },
    { name: 'AMOUAGE', slug: 'Amouage' },
    { name: 'KILIAN', slug: 'Kilian' },
    { name: 'PARFUMS DE MARLY', slug: 'Parfums de Marly' },
    { name: 'DIOR', slug: 'Dior' },
    { name: 'CHANEL', slug: 'Chanel' },
  ];

  const clientReviews = [
    {
      name: 'Amine B.',
      city: 'Hydra, Alger',
      perfume: 'Baccarat Rouge 540 Extrait',
      quote:
        'Batch code vérifié sur place avant paiement. Packaging scellé impeccable et livraison le jour même à Alger. Une vraie référence pour les parfums originaux.',
    },
    {
      name: 'Sarah M.',
      city: 'Bir El Djir, Oran',
      perfume: "Kilian Angels' Share",
      quote:
        "Tenue phénoménale de plus de 12h, exactement le même sillage que mon flacon acheté à Paris. L'équipe WhatsApp m'a parfaitement conseillée.",
    },
    {
      name: 'Walid K.',
      city: 'El Khroub, Constantine',
      perfume: 'Xerjoff XJ 1861 Naxos',
      quote:
        'Reçu en 48h en Stop-Desk. Flacon original scellé avec un échantillon en cadeau. Service VIP irréprochable du début à la fin.',
    },
  ];

  return (
    <div className="bg-[#080808] text-[#F8F8F8] min-h-screen overflow-hidden">
      {/* ================= 1. SPLIT CINEMATIC LUXURY HERO ================= */}
      <section className="relative min-h-[88vh] flex items-center px-4 sm:px-6 lg:px-8 py-14 sm:py-20 bg-noir-radial bg-noir-grain overflow-hidden">
        {/* Ambient lighting orbs */}
        <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-[#D4AF37]/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/6 w-[420px] h-[420px] bg-[#F3E5AB]/5 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#121212]/90 border border-[#D4AF37]/35 shadow-xl backdrop-blur-md"
            >
              <Crown className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-semibold text-[#F3E5AB]">
                Maison de Haute Parfumerie &middot; Alger
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-4"
            >
              <p
                className="text-lg sm:text-xl text-[#D4AF37]/90 italic tracking-wide"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                &ldquo;Your Guarantee of Original Luxury&rdquo;
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                L&apos;Excellence du Parfum <br />
                <span className="gold-shimmer-text uppercase">100% Authentique</span>
              </h1>

              <p className="max-w-xl mx-auto lg:mx-0 text-sm sm:text-base text-[#A3A3A3] font-light leading-relaxed">
                Découvrez les créations rares de <strong className="text-white/90 font-medium">Xerjoff</strong>,{' '}
                <strong className="text-white/90 font-medium">Maison Francis Kurkdjian</strong>,{' '}
                <strong className="text-white/90 font-medium">Creed</strong> et{' '}
                <strong className="text-white/90 font-medium">Tom Ford</strong>. Flacons scellés et testeurs certifiés, livrés dans les 58 Wilayas avec paiement à la réception.
              </p>
            </motion.div>

            {/* HERO CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1"
            >
              <Link
                href="/catalogue"
                className="w-full sm:w-auto gold-button py-4 px-8 rounded-xl text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2.5 shadow-2xl"
              >
                <span>Explorer la Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href="https://wa.me/213555123456?text=Bonjour%20Redouane,%20je%20souhaite%20un%20conseil%20personnalis%C3%A9%20pour%20choisir%20mon%20parfum%20original."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto gold-button-outline py-4 px-7 rounded-xl text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 backdrop-blur-md"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366]" />
                <span>Conseiller VIP WhatsApp</span>
              </a>
            </motion.div>

            {/* TRUST PILLARS */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.38 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4"
            >
              <div className="flex items-center gap-3 p-3.5 rounded-2xl glass-card">
                <div className="p-2 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#D4AF37]">
                  <ShieldCheck className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <span className="font-serif text-[11px] font-bold text-white block">
                    100% Authentique
                  </span>
                  <span className="text-[10px] text-[#9A9A9A]">Batch codes vérifiables</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl glass-card">
                <div className="p-2 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#D4AF37]">
                  <Truck className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <span className="font-serif text-[11px] font-bold text-white block">
                    58 Wilayas Express
                  </span>
                  <span className="text-[10px] text-[#9A9A9A]">Alger 24h &bull; Stop-Desk</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl glass-card">
                <div className="p-2 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/25 text-[#D4AF37]">
                  <Banknote className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <span className="font-serif text-[11px] font-bold text-white block">
                    Paiement Cash COD
                  </span>
                  <span className="text-[10px] text-[#9A9A9A]">Inspection avant paiement</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SPOTLIGHT SHOWCASE CARD */}
          {activeHeroPerfume && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative max-w-md mx-auto rounded-3xl p-4 bg-gradient-to-b from-[#171717] to-[#0B0B0B] border border-[#D4AF37]/35 shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(212,175,55,0.12)]">
                {/* Spotlight Header */}
                <div className="flex items-center justify-between px-2 pb-3">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> Pièce Maîtresse
                  </span>
                  <div className="flex gap-1.5">
                    {heroSpotlightList.map((item, i) => (
                      <button
                        key={item.id}
                        onClick={() => setHeroShowcaseIdx(i)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                          heroShowcaseIdx === i ? 'w-6 bg-[#D4AF37]' : 'w-2 bg-white/20 hover:bg-white/40'
                        }`}
                        aria-label={`Afficher ${item.name}`}
                      />
                    ))}
                  </div>
                </div>

                {/* Spotlight Image */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeHeroPerfume.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.35 }}
                  >
                    <Link
                      href={`/produit/${activeHeroPerfume.slug}`}
                      className="block relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-black border border-white/10 group"
                    >
                      <img
                        src={activeHeroPerfume.images[0]}
                        alt={activeHeroPerfume.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

                      <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md border border-[#D4AF37]/40 px-2.5 py-1 rounded-full text-[10px] text-[#F3E5AB] flex items-center gap-1">
                        <Award className="w-3 h-3 text-[#D4AF37]" /> Scellé Original
                      </div>

                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] font-bold block">
                          {activeHeroPerfume.brand}
                        </span>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-0.5">
                          {activeHeroPerfume.name}
                        </h3>
                        <p className="text-[11px] text-white/75 mt-1 truncate">
                          {activeHeroPerfume.olfactory_pyramid.top}
                        </p>
                      </div>
                    </Link>

                    {/* Spotlight Bottom Action */}
                    <div className="pt-4 px-1 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-[#9A9A9A] block">
                          {activeHeroPerfume.variants[0]?.volume_ml}ml &middot;{' '}
                          {activeHeroPerfume.concentration}
                        </span>
                        <span className="font-serif text-xl font-bold text-[#F3E5AB]">
                          {formatDZD(activeHeroPerfume.variants[0]?.price)}
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          const v = activeHeroPerfume.variants[0];
                          if (!v) return;
                          quickBuyNow({
                            product_id: activeHeroPerfume.id,
                            name: activeHeroPerfume.name,
                            brand: activeHeroPerfume.brand,
                            slug: activeHeroPerfume.slug,
                            image: activeHeroPerfume.images[0] || '',
                            volume_ml: v.volume_ml,
                            type: v.type,
                            price: v.price,
                            variant_id: v.id,
                          });
                        }}
                        className="gold-button py-2.5 px-4 rounded-xl text-[11px] uppercase tracking-wider flex items-center gap-1.5 shadow-lg"
                      >
                        <Zap className="w-3.5 h-3.5" />
                        <span>1-Clic COD</span>
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* ================= 2. LUXURY MAISONS MARQUEE ================= */}
      <section className="border-y border-[#D4AF37]/15 bg-[#0B0B0B] py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10">
          {[...luxuryHouses, ...luxuryHouses].map((house, idx) => (
            <Link
              key={`${house.slug}-${idx}`}
              href={`/catalogue?brand=${encodeURIComponent(house.slug)}`}
              className="flex items-center gap-10 text-xs sm:text-sm font-serif tracking-[0.28em] text-white/50 hover:text-[#D4AF37] transition-colors whitespace-nowrap"
            >
              <span>{house.name}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40" />
            </Link>
          ))}
        </div>
      </section>

      {/* ================= 3. FEATURED LUXURY SELECTION ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Sélection d&apos;Exception</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold mt-2">
              Les Chefs-d&apos;Œuvre les Plus Convoités
            </h2>
          </div>
          <Link
            href="/catalogue"
            className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] hover:text-white flex items-center gap-1.5 transition-colors group w-fit"
          >
            <span>Voir tout le catalogue ({products.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((product) => (
            <PerfumeCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* ================= 4. OLFACTORY CATEGORIES ================= */}
      <section className="py-20 bg-[#0B0B0B] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4AF37] font-semibold">
              Univers &amp; Sillage
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold mt-2">
              Explorez par Famille de Senteurs
            </h2>
            <p className="text-xs sm:text-sm text-[#9A9A9A] mt-2.5">
              Chaque fragrance raconte une histoire royale, sélectionnée pour une tenue irréprochable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* HOMME */}
            <Link
              href="/catalogue?gender=homme"
              className="group relative h-[380px] rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500 flex flex-col justify-end p-7 shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop"
                alt="Parfums Homme"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] font-bold">
                  Collection Masculine
                </span>
                <h3 className="font-serif text-2xl text-white font-bold">
                  Charisme &amp; Puissance
                </h3>
                <p className="text-xs text-[#BDBDBD]">
                  Creed Aventus, Sauvage Elixir, Layton, Bleu de Chanel...
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#F3E5AB] font-semibold pt-2 group-hover:translate-x-1 transition-transform">
                  Découvrir la sélection &rarr;
                </span>
              </div>
            </Link>

            {/* NICHE & MIXTE */}
            <Link
              href="/catalogue?gender=mixte"
              className="group relative h-[380px] rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500 flex flex-col justify-end p-7 shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=1000&auto=format&fit=crop"
                alt="Parfums Niche & Mixtes"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] font-bold">
                  Niche &amp; Unisexe
                </span>
                <h3 className="font-serif text-2xl text-white font-bold">
                  L&apos;Or Rouge &amp; Ambre Gris
                </h3>
                <p className="text-xs text-[#BDBDBD]">
                  Baccarat Rouge 540, Xerjoff Naxos, Tobacco Vanille, Angels&apos; Share...
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#F3E5AB] font-semibold pt-2 group-hover:translate-x-1 transition-transform">
                  Découvrir la sélection &rarr;
                </span>
              </div>
            </Link>

            {/* TESTEURS & DÉCANTS */}
            <Link
              href="/catalogue"
              className="group relative h-[380px] rounded-3xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all duration-500 flex flex-col justify-end p-7 shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop"
                alt="Testeurs & Décants"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] font-bold">
                  Opportunités Rares
                </span>
                <h3 className="font-serif text-2xl text-white font-bold">
                  Testeurs Originaux &amp; Décants
                </h3>
                <p className="text-xs text-[#BDBDBD]">
                  Même jus 100% authentique en boîte blanche d&apos;origine à tarif privilégié.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#F3E5AB] font-semibold pt-2 group-hover:translate-x-1 transition-transform">
                  Découvrir la sélection &rarr;
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= 5. NEW ARRIVALS GRID ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Nouveautés &amp; Réassorts Récents</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold mt-2">
              Derniers Arrivages en Boutique
            </h2>
          </div>
          <Link
            href="/catalogue?sort=newest"
            className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] hover:text-white flex items-center gap-1.5 transition-colors group w-fit"
          >
            <span>Voir les nouveautés</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.slice(0, 4).map((product) => (
            <PerfumeCard
              key={product.id}
              product={product}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </section>

      {/* ================= 6. INTERACTIVE 58 WILAYAS CALCULATOR WIDGET ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0B0B0B] border-y border-white/5">
        <div className="max-w-5xl mx-auto glass-panel rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-1.5">
                  <Truck className="w-4 h-4" />
                  <span>Calculateur Tarifaire 58 Wilayas</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold">
                  Estimez Votre Livraison Express
                </h3>
              </div>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/50 border border-[#D4AF37]/30 text-xs text-[#F3E5AB]">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>Alger &rarr; {calcWilayaObj.name}</span>
                <span className="text-white/30">|</span>
                <span className="text-[#9A9A9A]">Zone {calcWilayaObj.zone}</span>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
              {/* WILAYA DROPDOWN */}
              <div className="flex flex-col justify-center">
                <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-2">
                  Votre Wilaya de destination :
                </label>
                <select
                  value={selectedCalcWilaya}
                  onChange={(e) => setSelectedCalcWilaya(e.target.value)}
                  className="w-full bg-[#161616] border border-[#D4AF37]/40 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  {ALGERIA_WILAYAS.map((w) => (
                    <option key={w.code} value={w.code} className="bg-[#161616] text-white">
                      {w.code} - {w.name} ({w.ar_name})
                    </option>
                  ))}
                </select>
                <span className="text-[11px] text-[#9A9A9A] mt-2">
                  Transporteurs : Yalidine Express &amp; ZR Express
                </span>
              </div>

              {/* DOMICILE CARD */}
              <div className="p-5 rounded-2xl bg-[#151515] border border-white/10 hover:border-[#D4AF37]/40 transition-colors flex flex-col justify-between">
                <span className="text-[10px] text-[#9A9A9A] uppercase tracking-[0.18em] font-semibold">
                  Livraison à Domicile
                </span>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#F3E5AB] my-2">
                  {formatDZD(calcWilayaObj.home_price)}
                </span>
                <span className="text-xs text-white/60">
                  Délai estimé : <strong className="text-white">{calcWilayaObj.estimated_days}</strong>
                </span>
              </div>

              {/* STOPDESK CARD */}
              <div className="p-5 rounded-2xl bg-[#151515] border border-white/10 hover:border-[#D4AF37]/40 transition-colors flex flex-col justify-between">
                <span className="text-[10px] text-[#9A9A9A] uppercase tracking-[0.18em] font-semibold">
                  Bureau Relais (Stop-Desk)
                </span>
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#D4AF37] my-2">
                  {formatDZD(calcWilayaObj.stopdesk_price)}
                </span>
                <span className="text-xs text-white/60">
                  Retrait rapide en agence ({calcWilayaObj.estimated_days})
                </span>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
              <span className="flex items-center gap-2 text-[#F3E5AB]">
                <Sparkles className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
                <span>
                  Privilège Alger : <strong>Livraison offerte</strong> dès 30 000 DZD d&apos;achats.
                </span>
              </span>

              <Link
                href="/catalogue"
                className="gold-button py-3 px-6 rounded-xl text-xs uppercase tracking-widest flex-shrink-0"
              >
                Commander Maintenant
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. VERIFIED CLIENT REVIEWS (ALGERIA) ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#D4AF37] font-semibold">
            Confiance &amp; Excellence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold mt-2">
            La Voix de Nos Clients Connaisseurs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {clientReviews.map((rev, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-[#101010] border border-white/10 hover:border-[#D4AF37]/35 transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-[#D4AF37]">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#D4AF37]/25" />
                </div>

                <p className="text-xs sm:text-sm text-white/85 leading-relaxed italic">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <span className="font-serif text-sm font-bold text-white block">
                    {rev.name}
                  </span>
                  <span className="text-[11px] text-[#9A9A9A]">{rev.city}</span>
                </div>
                <span className="text-[10px] text-[#D4AF37] bg-[#D4AF37]/10 border border-[#D4AF37]/20 px-2.5 py-1 rounded-full">
                  {rev.perfume}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ================= 8. AUTHENTICITY PLEDGE & GUARANTEE ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              <ShieldCheck className="w-5 h-5" />
              <span>Garantie Suprême &bull; Redouane</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold leading-tight">
              Pourquoi l&apos;Authenticité Chez Nous N&apos;est Jamais un Hasard.
            </h2>
            <p className="text-sm text-[#9A9A9A] leading-relaxed">
              Sur le marché algérien saturé de répliques dites &quot;Grade A&quot;,{' '}
              <strong className="text-white">ORIGINAL ONLY REDOUANE</strong> s&apos;érige comme le rempart d&apos;intégrité absolue. Tous nos flacons proviennent directement des circuits autorisés des maisons mères et distributeurs officiels européens.
            </p>

            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#111111] border border-white/5">
                <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-white/90 leading-relaxed">
                  <strong>Batch Codes Concordants :</strong> Le numéro de série gravé au laser sous le flacon correspond fidèlement à celui embossé sur le coffret scellé.
                </p>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#111111] border border-white/5">
                <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-white/90 leading-relaxed">
                  <strong>Inspection Avant Paiement :</strong> Le livreur vous remet le colis, vous pouvez vérifier le conditionnement avant d&apos;effectuer le règlement en espèces.
                </p>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#111111] border border-white/5">
                <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-white/90 leading-relaxed">
                  <strong>Testeurs d&apos;Origine en Boîte Blanche :</strong> Jamais de jus douteux, nous proposons également les flacons de démonstration originaux d&apos;usine.
                </p>
              </div>
            </div>
          </div>

          <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border border-[#D4AF37]/35 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop"
              alt="Flacon de luxe authentique"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-85" />
            <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-black/75 backdrop-blur-xl border border-[#D4AF37]/25">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4AF37] font-bold block">
                Boutique Certifiée &middot; Chéraga, Alger
              </span>
              <p
                className="text-base text-white mt-1 italic"
                style={{ fontFamily: 'var(--font-editorial)' }}
              >
                &ldquo;Votre confiance est notre plus précieux parfum.&rdquo; — Redouane
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK VIEW MODAL */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
