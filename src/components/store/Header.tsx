'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShoppingBag,
  Search,
  Menu,
  X,
  ShieldCheck,
  Truck,
  PhoneCall,
  Sparkles,
  ExternalLink,
  ArrowRight,
  Crown,
} from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { motion, AnimatePresence } from 'framer-motion';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { formatDZD } from '@/lib/utils';
import { getProducts, getStoreSettings } from '@/lib/store-data';
import { Product } from '@/types';

export function Header() {
  const pathname = usePathname();
  const { totalCount, setIsCartDrawerOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [announcementText, setAnnouncementText] = useState(
    'PAIEMENT À LA LIVRAISON (COD) • INSPECTION AVANT PAIEMENT'
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    getProducts().then((res) => {
      if (res && res.length > 0) setProducts(res);
    });

    const settings = getStoreSettings();
    if (settings?.announcement_bar?.enabled && settings.announcement_bar.text) {
      setAnnouncementText(settings.announcement_bar.text);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Filtered products for instant search autocomplete
  const searchResults = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.concentration.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.olfactory_pyramid.top.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.olfactory_pyramid.heart.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.olfactory_pyramid.base.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.variants.some((v) => v.type.toLowerCase().includes(searchQuery.toLowerCase()))
        )
        .slice(0, 6)
    : [];

  const quickSearchTags = ['Baccarat Rouge', 'Xerjoff', 'Creed', 'Oud', 'Vanille', 'Tester'];

  const navLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'Catalogue', href: '/catalogue' },
    { label: 'Homme', href: '/catalogue?gender=homme' },
    { label: 'Femme & Mixte', href: '/catalogue?gender=mixte' },
    { label: 'Niche Exclusif', href: '/catalogue?brand=xerjoff,mfk,amouage,creed' },
    { label: 'Suivi Colis', href: '/suivi' },
  ];

  return (
    <>
      {/* 1. TOP LUXURY ANNOUNCEMENT RIBBON */}
      <div className="bg-[#0B0B0B] border-b border-[#D4AF37]/20 text-[11px] py-2 px-4 tracking-wider text-[#F8F8F8]/90 print:hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="hidden lg:flex items-center gap-4 text-[10px] tracking-[0.16em] text-[#D4AF37] font-medium uppercase">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Authentique Certifié
            </span>
            <span className="text-white/15">|</span>
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" /> 58 Wilayas &bull; Alger 24h
            </span>
          </div>

          <div className="mx-auto lg:mx-0 flex items-center gap-2 text-center truncate">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse flex-shrink-0" />
            <span className="text-[#F3E5AB] text-[10px] sm:text-[11px] tracking-[0.14em] uppercase truncate">
              {announcementText}
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-[10px] text-[#9A9A9A] tracking-wider">
            <a
              href="tel:+213555123456"
              className="flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors font-mono"
            >
              <PhoneCall className="w-3 h-3 text-[#D4AF37]" /> +213 555 12 34 56
            </a>
            <span className="text-white/15">|</span>
            <Link
              href="/admin"
              className="hover:text-[#D4AF37] transition-colors uppercase tracking-[0.18em] font-medium"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN LUXURY STICKY HEADER */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 print:hidden ${
          scrolled
            ? 'bg-[#080808]/92 backdrop-blur-xl border-b border-[#D4AF37]/25 shadow-[0_12px_40px_rgba(0,0,0,0.85)] py-2.5'
            : 'bg-[#080808]/80 backdrop-blur-md border-b border-white/5 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 -ml-2 text-[#F8F8F8] hover:text-[#D4AF37] transition-colors rounded-xl hover:bg-white/5"
            aria-label="Ouvrir le menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* BRAND CREST & WORDMARK */}
          <Link href="/" className="flex flex-col items-center lg:items-start group flex-shrink-0">
            <div className="flex items-center gap-2">
              <Crown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#D4AF37] opacity-90 group-hover:scale-110 transition-transform duration-300" />
              <span className="font-serif tracking-[0.16em] sm:tracking-[0.22em] text-sm sm:text-lg xl:text-xl font-bold gold-gradient-text uppercase whitespace-nowrap">
                ORIGINAL ONLY REDOUANE
              </span>
            </div>
            <span className="text-[8px] sm:text-[9px] tracking-[0.32em] text-[#9A9A9A] uppercase font-light mt-0.5">
              Haute Parfumerie &middot; Alger
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-[11px] uppercase tracking-[0.18em] transition-all duration-200 relative py-1.5 whitespace-nowrap ${
                    isActive
                      ? 'text-[#F3E5AB] font-semibold'
                      : 'text-[#F8F8F8]/75 hover:text-[#D4AF37]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT ACTIONS: SEARCH PILL & CART */}
          <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
            {/* Desktop search pill */}
            <button
              onClick={() => setSearchOpen(true)}
              className="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#121212] hover:bg-[#191919] border border-white/10 hover:border-[#D4AF37]/40 text-xs text-[#9A9A9A] hover:text-white transition-all group"
              aria-label="Rechercher un parfum"
            >
              <Search className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[11px] tracking-wide">Rechercher...</span>
              <kbd className="hidden xl:inline-block text-[9px] px-1.5 py-0.5 rounded bg-black/60 border border-white/10 text-white/40 font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Mobile search icon */}
            <button
              onClick={() => setSearchOpen(true)}
              className="sm:hidden p-2 text-[#F8F8F8] hover:text-[#D4AF37] transition-colors rounded-full hover:bg-white/5"
              aria-label="Rechercher un parfum"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* SHOPPING BAG */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative flex items-center gap-2 p-2.5 sm:px-3.5 sm:py-2 bg-[#141414] hover:bg-[#1D1D1D] border border-[#D4AF37]/35 hover:border-[#D4AF37] rounded-full transition-all group gold-glow"
              aria-label="Voir le panier"
            >
              <ShoppingBag className="w-4.5 h-4.5 text-[#F3E5AB] group-hover:text-[#D4AF37] transition-colors" />
              <span className="hidden sm:inline text-[11px] uppercase tracking-widest font-semibold text-white/90">
                Panier
              </span>
              {totalCount > 0 && (
                <motion.span
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#080808] font-bold text-[10px] flex items-center justify-center shadow-lg"
                >
                  {totalCount}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* 3. MOBILE SLIDE-OUT MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md lg:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-4/5 max-w-sm h-full bg-[#0B0B0B] border-r border-[#D4AF37]/25 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Crown className="w-4 h-4 text-[#D4AF37]" />
                    <span className="font-serif text-xs tracking-[0.2em] text-[#F3E5AB] font-bold uppercase">
                      ORIGINAL ONLY REDOUANE
                    </span>
                  </div>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-white/70 hover:text-white rounded-full hover:bg-white/5"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-1.5 mt-6">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between text-xs uppercase tracking-[0.18em] py-3.5 px-3 rounded-xl transition-colors ${
                          isActive
                            ? 'bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold border border-[#D4AF37]/30'
                            : 'text-white/85 hover:text-[#D4AF37] hover:bg-white/5'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-50" />
                      </Link>
                    );
                  })}
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs uppercase tracking-widest text-[#D4AF37] py-3 px-3 mt-4 flex items-center gap-2 rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Espace Administration
                  </Link>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 text-xs text-[#9A9A9A] space-y-2.5">
                <p className="flex items-center gap-2 text-[#D4AF37] font-medium">
                  <ShieldCheck className="w-4 h-4" /> 100% Authentique Certifié
                </p>
                <p>📞 +213 555 12 34 56</p>
                <p className="text-[11px] leading-relaxed">
                  📍 Centre Commercial El Qods, Chéraga, Alger
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. INSTANT SEARCH SPOTLIGHT OVERLAY */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSearchOpen(false);
              setSearchQuery('');
            }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl p-4 sm:p-8 flex flex-col items-center"
          >
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl mt-8 sm:mt-14 relative"
            >
              <div className="flex items-center justify-between pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-xs uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">
                    Recherche Haute Parfumerie
                  </span>
                </div>
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative">
                <Search className="w-5 h-5 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Nom de parfum, maison ou note (ex: Naxos, Safran, Oud, Tester)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#121212] border border-[#D4AF37]/45 rounded-2xl py-4 pl-12 pr-12 text-[#F8F8F8] placeholder-white/35 focus:outline-none focus:border-[#D4AF37] text-sm sm:text-base shadow-2xl"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-white/50 hover:text-white"
                  >
                    Effacer
                  </button>
                )}
              </div>

              {/* QUICK POPULAR TAGS WHEN EMPTY */}
              {!searchQuery.trim() && (
                <div className="mt-5 p-5 rounded-2xl bg-[#111111]/90 border border-white/10 space-y-3">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#9A9A9A] block">
                    Recherches Populaires
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {quickSearchTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="px-3.5 py-1.5 rounded-full bg-[#181818] hover:bg-[#D4AF37] text-xs text-white/80 hover:text-black border border-white/10 hover:border-[#D4AF37] transition-all"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* SEARCH RESULTS */}
              <div className="mt-4 max-h-[58vh] overflow-y-auto space-y-2 pr-1">
                {searchQuery.trim() && searchResults.length === 0 && (
                  <div className="p-8 text-center text-[#9A9A9A] text-sm bg-[#111111] rounded-2xl border border-white/10 space-y-3">
                    <p>
                      Aucun parfum trouvé pour &quot;<strong className="text-white">{searchQuery}</strong>&quot;.
                    </p>
                    <a
                      href={`https://wa.me/213555123456?text=${encodeURIComponent(
                        `Bonjour Redouane, je recherche le parfum : ${searchQuery}. Pouvez-vous me le commander ?`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-xs text-[#D4AF37] hover:underline"
                    >
                      Demander une commande spéciale sur WhatsApp &rarr;
                    </a>
                  </div>
                )}

                {searchResults.map((product) => {
                  const lowestPrice = Math.min(...product.variants.map((v) => v.price));
                  return (
                    <Link
                      key={product.id}
                      href={`/produit/${product.slug}`}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between p-3.5 bg-[#121212] hover:bg-[#1A1A1A] rounded-2xl border border-white/10 hover:border-[#D4AF37]/40 transition-all group"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-black relative flex-shrink-0 border border-white/10">
                          {product.images[0] && (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                            {product.brand}
                          </span>
                          <h4 className="text-sm font-serif text-white font-semibold truncate group-hover:text-[#F3E5AB] transition-colors">
                            {product.name}
                          </h4>
                          <span className="text-[11px] text-[#9A9A9A] block truncate">
                            {product.concentration} &middot; {product.olfactory_pyramid.top}
                          </span>
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0 pl-3">
                        <span className="text-[10px] text-[#9A9A9A] block uppercase tracking-wider">
                          Dès
                        </span>
                        <span className="text-sm font-serif font-bold text-[#F3E5AB]">
                          {formatDZD(lowestPrice)}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
