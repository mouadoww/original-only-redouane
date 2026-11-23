'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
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
  Search
} from 'lucide-react';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { ALGERIA_WILAYAS } from '@/data/wilayas';
import { PerfumeCard } from '@/components/store/PerfumeCard';
import { QuickViewModal } from '@/components/store/QuickViewModal';
import { Product } from '@/types';
import { formatDZD } from '@/lib/utils';
import { getProducts } from '@/lib/store-data';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedCalcWilaya, setSelectedCalcWilaya] = useState('16'); // Alger default

  useEffect(() => {
    getProducts().then((res) => {
      if (res && res.length > 0) setProducts(res);
    });
  }, []);

  const featuredProducts = products.filter((p) => p.is_featured);
  const newArrivals = products.filter((p) => p.is_new_arrival);

  const calcWilayaObj = ALGERIA_WILAYAS.find((w) => w.code === selectedCalcWilaya) || ALGERIA_WILAYAS[15];

  return (
    <div className="bg-[#080808] text-[#F8F8F8] min-h-screen">
      {/* ================= 1. CINEMATIC NOIR & GOLD HERO ================= */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8 py-20 bg-noir-radial">
        {/* Atmospheric gold glow in background */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-[#D4AF37]/8 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-[#F3E5AB]/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-8">
          {/* BADGE CREST */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141414] border border-[#D4AF37]/40 shadow-xl"
          >
            <Crown className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[11px] uppercase tracking-[0.28em] font-semibold text-[#F3E5AB]">
              Boutique Officielle &middot; Haute Parfumerie Algérie
            </span>
          </motion.div>

          {/* MAIN HERO HEADINGS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className="space-y-4"
          >
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.12]">
              L&apos;Excellence du Parfum <br />
              <span className="gold-gradient-text uppercase">100% Authentique</span>
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#9A9A9A] font-light tracking-wide leading-relaxed">
              Plongez dans l&apos;univers des plus grandes maisons de niche au monde : Xerjoff, Maison Francis Kurkdjian, Creed, Initio et Tom Ford. Flacons scellés d&apos;origine certifiée, livrés chez vous dans les 58 Wilayas d&apos;Algérie avec paiement à la réception.
            </p>
          </motion.div>

          {/* CALL TO ACTIONS */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <Link
              href="/catalogue"
              className="w-full sm:w-auto gold-button py-4 px-8 rounded-xl text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2 shadow-2xl hover:scale-105 active:scale-95 transition-transform"
            >
              <span>Explorer la Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="https://wa.me/213555123456?text=Bonjour%20Redouane,%20je%20souhaite%20un%20conseil%20personnalis%C3%A9%20pour%20choisir%20mon%20parfum%20original."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto gold-button-outline py-4 px-8 rounded-xl text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 bg-black/40 backdrop-blur-sm hover:scale-105 transition-transform"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>Conseiller VIP WhatsApp</span>
            </a>
          </motion.div>

          {/* 3 VALUE PILLARS BADGES */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.45 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-10 max-w-4xl mx-auto"
          >
            <div className="flex items-center justify-center sm:justify-start gap-3 p-4 rounded-xl bg-[#111111]/80 border border-white/5 backdrop-blur-sm">
              <ShieldCheck className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
              <div className="text-left">
                <span className="font-serif text-xs font-bold text-white block">100% Garanti Authentique</span>
                <span className="text-[11px] text-[#9A9A9A]">Flacons scellés & batch codes vérifiables</span>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3 p-4 rounded-xl bg-[#111111]/80 border border-white/5 backdrop-blur-sm">
              <Truck className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
              <div className="text-left">
                <span className="font-serif text-xs font-bold text-white block">Livraison 58 Wilayas</span>
                <span className="text-[11px] text-[#9A9A9A]">À domicile ou en agence Stop-Desk express</span>
              </div>
            </div>

            <div className="flex items-center justify-center sm:justify-start gap-3 p-4 rounded-xl bg-[#111111]/80 border border-white/5 backdrop-blur-sm">
              <Banknote className="w-6 h-6 text-[#D4AF37] flex-shrink-0" />
              <div className="text-left">
                <span className="font-serif text-xs font-bold text-white block">Paiement à la Livraison</span>
                <span className="text-[11px] text-[#9A9A9A]">Réglez en espèces à la réception de votre colis</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= 2. FEATURED LUXURY SELECTION ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Sélection d&apos;Exception</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold mt-2">
              Les Chefs-d&apos;Œuvre les Plus Convoités
            </h2>
          </div>
          <Link
            href="/catalogue"
            className="mt-4 md:mt-0 text-xs uppercase tracking-widest text-[#D4AF37] hover:text-white flex items-center gap-1.5 transition-colors group"
          >
            <span>Voir tout le catalogue ({products.length})</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* PRODUCTS GRID */}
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

      {/* ================= 3. OLFACTORY CATEGORIES ================= */}
      <section className="py-20 bg-[#0C0C0C] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              Univers & Sillage
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold mt-2">
              Explorez par Famille de Senteurs
            </h2>
            <p className="text-xs text-[#9A9A9A] mt-2">
              Chaque fragrance raconte une histoire royale, adaptée à chaque personnalité et occasion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* HOMME */}
            <Link
              href="/catalogue?gender=homme"
              className="group relative h-96 rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all flex flex-col justify-end p-8"
            >
              <img
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop"
                alt="Parfums Homme"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">
                  Collection Masculine
                </span>
                <h3 className="font-serif text-2xl text-white font-bold">
                  Charisme & Puissance
                </h3>
                <p className="text-xs text-[#9A9A9A]">
                  Creed Aventus, Sauvage Elixir, Layton, Bleu de Chanel...
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-white font-semibold pt-2 group-hover:text-[#D4AF37] transition-colors">
                  Découvrir &rarr;
                </span>
              </div>
            </Link>

            {/* FEMME & MIXTE */}
            <Link
              href="/catalogue?gender=mixte"
              className="group relative h-96 rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all flex flex-col justify-end p-8"
            >
              <img
                src="https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=1000&auto=format&fit=crop"
                alt="Parfums Niche & Mixtes"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">
                  Niche & Unisexe
                </span>
                <h3 className="font-serif text-2xl text-white font-bold">
                  L&apos;Or Rouge & Ambre Gris
                </h3>
                <p className="text-xs text-[#9A9A9A]">
                  Baccarat Rouge 540, Xerjoff Naxos, Tobacco Vanille, Angels&apos; Share...
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-white font-semibold pt-2 group-hover:text-[#D4AF37] transition-colors">
                  Découvrir &rarr;
                </span>
              </div>
            </Link>

            {/* TESTEURS & DÉCANTS */}
            <Link
              href="/catalogue?format=tester,decant"
              className="group relative h-96 rounded-2xl overflow-hidden border border-white/10 hover:border-[#D4AF37]/50 transition-all flex flex-col justify-end p-8"
            >
              <img
                src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop"
                alt="Testeurs & Décants"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="relative z-10 space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold">
                  Opportunités Rares
                </span>
                <h3 className="font-serif text-2xl text-white font-bold">
                  Testeurs Originaux & Décants
                </h3>
                <p className="text-xs text-[#9A9A9A]">
                  Même jus 100% authentique en boîte blanche d&apos;origine à prix doux.
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs text-white font-semibold pt-2 group-hover:text-[#D4AF37] transition-colors">
                  Découvrir &rarr;
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= 4. NEW ARRIVALS GRID ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
              <Flame className="w-4 h-4 text-orange-400" />
              <span>Nouveautés & Réassorts Récent</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-bold mt-2">
              Derniers Arrivages en Boutique
            </h2>
          </div>
          <Link
            href="/catalogue?sort=newest"
            className="mt-4 md:mt-0 text-xs uppercase tracking-widest text-[#D4AF37] hover:text-white flex items-center gap-1.5 transition-colors group"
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

      {/* ================= 5. INTERACTIVE 58 WILAYAS CALCULATOR WIDGET ================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#0D0D0D] border-t border-white/5">
        <div className="max-w-4xl mx-auto bg-[#141414] border border-[#D4AF37]/30 rounded-2xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-2">
              <Truck className="w-4 h-4" />
              <span>Calculateur Tarifaire Express</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-bold">
              Consultez les Frais de Livraison pour Votre Wilaya
            </h3>
            <p className="text-xs text-[#9A9A9A] mt-2 max-w-xl">
              Nous couvrons l&apos;intégralité des 58 Wilayas d&apos;Algérie avec les transporteurs les plus fiables (Yalidine Express & ZR Express).
            </p>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* WILAYA DROPDOWN */}
              <div>
                <label className="text-xs text-white/70 block mb-2 font-medium">
                  Choisissez votre Wilaya :
                </label>
                <select
                  value={selectedCalcWilaya}
                  onChange={(e) => setSelectedCalcWilaya(e.target.value)}
                  className="w-full bg-[#1C1C1C] border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  {ALGERIA_WILAYAS.map((w) => (
                    <option key={w.code} value={w.code} className="bg-[#1C1C1C] text-white">
                      {w.code} - {w.name} ({w.ar_name})
                    </option>
                  ))}
                </select>
              </div>

              {/* DOMICILE CARD */}
              <div className="p-4 rounded-xl bg-[#181818] border border-white/10">
                <span className="text-[11px] text-[#9A9A9A] uppercase tracking-wider block">
                  Livraison à Domicile
                </span>
                <span className="font-serif text-2xl font-bold text-[#F3E5AB] mt-1 block">
                  {formatDZD(calcWilayaObj.home_price)}
                </span>
                <span className="text-xs text-white/50 block mt-1">
                  Délai estimé : {calcWilayaObj.estimated_days}
                </span>
              </div>

              {/* STOPDESK CARD */}
              <div className="p-4 rounded-xl bg-[#181818] border border-white/10">
                <span className="text-[11px] text-[#9A9A9A] uppercase tracking-wider block">
                  Bureau Relais (Stop-Desk)
                </span>
                <span className="font-serif text-2xl font-bold text-[#D4AF37] mt-1 block">
                  {formatDZD(calcWilayaObj.stopdesk_price)}
                </span>
                <span className="text-xs text-white/50 block mt-1">
                  Retrait rapide en agence
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-[#9A9A9A] gap-4">
              <span className="flex items-center gap-1.5 text-[#F3E5AB]">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                Offre Spéciale : Livraison Gratuite sur Alger pour toute commande dès 30 000 DZD !
              </span>

              <Link
                href="/catalogue"
                className="gold-button py-2.5 px-6 rounded-lg text-xs uppercase tracking-widest font-semibold flex-shrink-0"
              >
                Commander avec cette Wilaya
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 6. AUTHENTICITY PLEDGE & GUARANTEE ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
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
              Sur le marché algérien saturé de répliques et de contrefaçons dites &quot;Grade A&quot;, <strong>ORIGINAL ONLY REDOUANE</strong> s&apos;érige comme le rempart d&apos;intégrité absolue. Tous nos flacons proviennent directement des circuits autorisés des maisons mères et distributeurs officiels européens.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-white/90">
                  <strong>Batch Codes Concordants :</strong> Le numéro de série gravé au laser sous le flacon correspond fidèlement à celui embossé sur le coffret scellé.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-white/90">
                  <strong>Inspection Avant Paiement :</strong> Le livreur vous remet le colis, vous pouvez vérifier le conditionnement avant d&apos;effectuer le règlement en espèces.
                </p>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-white/90">
                  <strong>Testeurs d&apos;Origine en Boîte Blanche :</strong> Jamais de décantation artisanale douteuse, nous proposons aussi les flacons de démonstration originaux d&apos;usine.
                </p>
              </div>
            </div>
          </div>

          <div className="relative aspect-square max-w-md mx-auto rounded-2xl overflow-hidden border border-[#D4AF37]/30 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1523293182086-7651a899d37f?q=80&w=1000&auto=format&fit=crop"
              alt="Flacon de luxe authentique"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/75 backdrop-blur-md border border-white/10">
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block">
                Boutique Certifiée &middot; Alger
              </span>
              <p className="text-xs text-white mt-1">
                &quot;Votre confiance est notre plus précieux parfum.&quot; — Redouane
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

