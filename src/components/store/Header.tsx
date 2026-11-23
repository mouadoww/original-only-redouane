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
  ExternalLink
} from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { motion, AnimatePresence } from 'framer-motion';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { formatDZD } from '@/lib/utils';
import Image from 'next/image';

export function Header() {
  const pathname = usePathname();
  const { totalCount, setIsCartDrawerOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filtered products for instant search autocomplete
  const searchResults = searchQuery.trim()
    ? SEED_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.olfactory_pyramid.top.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.olfactory_pyramid.heart.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.olfactory_pyramid.base.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const navLinks = [
    { label: 'Accueil', href: '/' },
    { label: 'Catalogue', href: '/catalogue' },
    { label: 'Homme', href: '/catalogue?gender=homme' },
    { label: 'Femme', href: '/catalogue?gender=femme' },
    { label: 'Niche Exclusif', href: '/catalogue?brand=xerjoff,mfk,amouage,creed' },
    { label: 'Suivre Mon Colis', href: '/suivi' },
  ];

  return (
    <>
      {/* 1. TOP ANNOUNCEMENT BAR */}
      <div className="bg-[#0D0D0D] border-b border-[#D4AF37]/20 text-xs py-2 px-4 text-center tracking-widest text-[#F8F8F8]/90 font-medium">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden md:flex items-center gap-4 text-[11px] text-[#D4AF37]">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% GARANTI AUTHENTIQUE
            </span>
            <span className="text-white/20">|</span>
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5" /> LIVRAISON 58 WILAYAS (ALGER 24H)
            </span>
          </div>

          <div className="mx-auto md:mx-0 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            <span className="text-[#F3E5AB]">PAIEMENT À LA LIVRAISON (CASH ON DELIVERY)</span>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-[11px] text-[#9A9A9A]">
            <a
              href="tel:+213555123456"
              className="flex items-center gap-1 hover:text-[#D4AF37] transition-colors"
            >
              <PhoneCall className="w-3 h-3 text-[#D4AF37]" /> +213 555 12 34 56
            </a>
            <span className="text-white/20">|</span>
            <Link href="/admin" className="hover:text-[#D4AF37] transition-colors text-[10px] tracking-wider uppercase">
              Espace Admin
            </Link>
          </div>
        </div>
      </div>

      {/* 2. MAIN LUXURY HEADER */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#D4AF37]/25 shadow-2xl py-3'
            : 'bg-[#080808]/80 backdrop-blur-sm border-b border-white/5 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-[#F8F8F8] hover:text-[#D4AF37] transition-colors"
            aria-label="Ouvrir le menu"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* BRAND LOGO & CREST */}
          <Link href="/" className="flex flex-col items-center group">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#D4AF37] opacity-80 group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-serif tracking-[0.25em] text-lg sm:text-xl lg:text-2xl font-bold gold-gradient-text uppercase">
                ORIGINAL ONLY REDOUANE
              </span>
              <Sparkles className="w-4 h-4 text-[#D4AF37] opacity-80 group-hover:-rotate-12 transition-transform duration-300" />
            </div>
            <span className="text-[9px] sm:text-[10px] tracking-[0.35em] text-[#9A9A9A] uppercase font-light">
              Haute Parfumerie &middot; Niche &middot; 100% Authentique
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`text-xs uppercase tracking-[0.18em] transition-all duration-200 relative py-1 ${
                    isActive
                      ? 'text-[#D4AF37] font-semibold'
                      : 'text-[#F8F8F8]/80 hover:text-[#D4AF37]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D4AF37]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ACTIONS: SEARCH & CART */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-[#F8F8F8] hover:text-[#D4AF37] transition-colors rounded-full hover:bg-white/5"
              aria-label="Rechercher un parfum"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* SHOPPING BAG */}
            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative p-2.5 bg-[#141414] hover:bg-[#1E1E1E] border border-[#D4AF37]/30 rounded-full transition-all group"
              aria-label="Voir le panier"
            >
              <ShoppingBag className="w-5 h-5 text-[#F8F8F8] group-hover:text-[#D4AF37] transition-colors" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#D4AF37] text-[#080808] font-bold text-[11px] flex items-center justify-center shadow-lg animate-pulse">
                  {totalCount}
                </span>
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
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md md:hidden"
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-4/5 max-w-sm h-full bg-[#0D0D0D] border-r border-[#D4AF37]/25 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="font-serif text-sm tracking-widest text-[#D4AF37] font-bold">
                    ORIGINAL ONLY REDOUANE
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-white/70 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm uppercase tracking-widest text-white/90 hover:text-[#D4AF37] py-2 border-b border-white/5"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs uppercase tracking-widest text-[#D4AF37] py-2 mt-4 flex items-center gap-2"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Espace Administration
                  </Link>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 text-xs text-[#9A9A9A] space-y-2">
                <p className="flex items-center gap-2 text-[#D4AF37]">
                  <ShieldCheck className="w-4 h-4" /> 100% Authentique Certifié
                </p>
                <p>📞 Service Client : +213 555 12 34 56</p>
                <p>📍 Centre Commercial El Qods, Chéraga, Alger</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. INSTANT SEARCH OVERLAY */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg p-4 sm:p-8 flex flex-col items-center"
          >
            <div className="w-full max-w-2xl mt-12 relative">
              <div className="flex items-center justify-between pb-4">
                <span className="text-xs uppercase tracking-widest text-[#D4AF37]">
                  Recherche Haute Parfumerie
                </span>
                <button
                  onClick={() => {
                    setSearchOpen(false);
                    setSearchQuery('');
                  }}
                  className="p-1 text-white/60 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="relative">
                <Search className="w-6 h-6 text-[#D4AF37] absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Tapez un nom de parfum, marque (ex: Xerjoff, Dior, Aventus, Vanille)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#141414] border border-[#D4AF37]/40 rounded-xl py-4 pl-14 pr-4 text-[#F8F8F8] placeholder-white/40 focus:outline-none focus:border-[#D4AF37] text-base"
                />
              </div>

              {/* SEARCH RESULTS */}
              <div className="mt-4 max-h-[60vh] overflow-y-auto space-y-2">
                {searchQuery.trim() && searchResults.length === 0 && (
                  <div className="p-8 text-center text-[#9A9A9A] text-sm bg-[#111111] rounded-xl border border-white/5">
                    Aucun parfum trouvé pour &quot;{searchQuery}&quot;. Essayez un autre mot-clé ou contactez-nous pour commander un parfum sur-mesure.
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
                      className="flex items-center justify-between p-3.5 bg-[#121212] hover:bg-[#1C1C1C] rounded-xl border border-[#D4AF37]/20 transition-colors group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-black relative flex-shrink-0 border border-white/10">
                          {product.images[0] && (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          )}
                        </div>
                        <div>
                          <span className="text-[10px] uppercase tracking-widest text-[#D4AF37]">
                            {product.brand}
                          </span>
                          <h4 className="text-sm font-serif text-white font-medium">
                            {product.name}
                          </h4>
                          <span className="text-xs text-[#9A9A9A]">
                            {product.concentration} &middot; {product.gender}
                          </span>
                        </div>
                      </div>

                      <div className="text-right">
                        <span className="text-xs text-[#9A9A9A] block">Dès</span>
                        <span className="text-sm font-semibold text-[#F3E5AB]">
                          {formatDZD(lowestPrice)}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

