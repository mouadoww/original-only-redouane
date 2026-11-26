'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Filter,
  X,
  SlidersHorizontal,
  Sparkles,
  RotateCcw,
  Search,
} from 'lucide-react';
import { SEED_PRODUCTS } from '@/data/seed-products';
import { PerfumeCard } from '@/components/store/PerfumeCard';
import { QuickViewModal } from '@/components/store/QuickViewModal';
import { Product } from '@/types';
import { formatDZD } from '@/lib/utils';
import { getProducts } from '@/lib/store-data';

function CatalogueContent() {
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedConcentration, setSelectedConcentration] = useState<string>('all');
  const [selectedFormat, setSelectedFormat] = useState<string>('all');
  const [selectedVolume, setSelectedVolume] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(80000);
  const [onlyInStock, setOnlyInStock] = useState(true);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');

  useEffect(() => {
    getProducts().then((res) => {
      if (res && res.length > 0) setProducts(res);
    });
  }, []);

  useEffect(() => {
    const genderParam = searchParams.get('gender');
    if (genderParam) setSelectedGender(genderParam);

    const brandParam = searchParams.get('brand');
    if (brandParam) {
      if (brandParam.includes(',')) {
        setSelectedBrand('niche');
      } else {
        setSelectedBrand(brandParam);
      }
    }

    const formatParam = searchParams.get('format');
    if (formatParam) {
      if (formatParam.includes('tester')) setSelectedFormat('tester');
      else if (formatParam.includes('decant')) setSelectedFormat('decant');
    }

    const sortParam = searchParams.get('sort');
    if (sortParam === 'newest') setSortBy('newest');
  }, [searchParams]);

  const brands = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.brand))).sort();
  }, [products]);

  const concentrations = ['Extrait de Parfum', 'Eau de Parfum', 'Elixir', 'Parfum'];
  const volumes = [10, 50, 60, 70, 90, 100, 125, 150];

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        if (searchQuery.trim()) {
          const query = searchQuery.toLowerCase();
          const matches =
            p.name.toLowerCase().includes(query) ||
            p.brand.toLowerCase().includes(query) ||
            p.description.toLowerCase().includes(query) ||
            p.olfactory_pyramid.top.toLowerCase().includes(query) ||
            p.olfactory_pyramid.heart.toLowerCase().includes(query) ||
            p.olfactory_pyramid.base.toLowerCase().includes(query);
          if (!matches) return false;
        }

        if (selectedBrand === 'niche') {
          const nicheBrands = [
            'Xerjoff',
            'Maison Francis Kurkdjian',
            'Creed',
            'Amouage',
            'Initio Parfums Privés',
            'Kilian',
            'Parfums de Marly',
          ];
          if (!nicheBrands.includes(p.brand)) return false;
        } else if (selectedBrand !== 'all') {
          if (p.brand.toLowerCase() !== selectedBrand.toLowerCase()) return false;
        }

        if (selectedGender !== 'all' && p.gender !== selectedGender) return false;
        if (selectedConcentration !== 'all' && p.concentration !== selectedConcentration) return false;

        if (selectedFormat !== 'all') {
          const hasFormat = p.variants.some((v) => {
            const t = v.type.toLowerCase();
            if (selectedFormat === 'sealed') return t.includes('scell');
            if (selectedFormat === 'tester') return t.includes('tester');
            if (selectedFormat === 'decant') return t.includes('décant') || t.includes('decant');
            return true;
          });
          if (!hasFormat) return false;
        }

        if (selectedVolume !== null) {
          const hasVolume = p.variants.some((v) => v.volume_ml === selectedVolume);
          if (!hasVolume) return false;
        }

        if (onlyInStock && !p.in_stock) return false;

        const lowestPrice = Math.min(...p.variants.map((v) => v.price));
        if (lowestPrice > maxPrice) return false;

        return true;
      })
      .sort((a, b) => {
        const lowestPriceA = Math.min(...a.variants.map((v) => v.price));
        const lowestPriceB = Math.min(...b.variants.map((v) => v.price));

        if (sortBy === 'price-asc') return lowestPriceA - lowestPriceB;
        if (sortBy === 'price-desc') return lowestPriceB - lowestPriceA;
        if (sortBy === 'newest') return (b.is_new_arrival ? 1 : 0) - (a.is_new_arrival ? 1 : 0);
        return (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0);
      });
  }, [
    products,
    searchQuery,
    selectedBrand,
    selectedGender,
    selectedConcentration,
    selectedFormat,
    selectedVolume,
    maxPrice,
    onlyInStock,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedBrand('all');
    setSelectedGender('all');
    setSelectedConcentration('all');
    setSelectedFormat('all');
    setSelectedVolume(null);
    setMaxPrice(80000);
    setOnlyInStock(true);
    setSortBy('featured');
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedBrand !== 'all' ||
    selectedGender !== 'all' ||
    selectedConcentration !== 'all' ||
    selectedFormat !== 'all' ||
    selectedVolume !== null ||
    maxPrice < 80000 ||
    !onlyInStock;

  const renderFiltersBody = () => (
    <div className="space-y-6">
      {/* GENRE */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold block mb-2.5">
          Genre
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { val: 'all', label: 'Tous' },
            { val: 'homme', label: 'Homme' },
            { val: 'femme', label: 'Femme' },
            { val: 'mixte', label: 'Mixte / Niche' },
          ].map((g) => (
            <button
              key={g.val}
              onClick={() => setSelectedGender(g.val)}
              className={`text-[11px] py-2 px-2.5 rounded-xl border transition-all ${
                selectedGender === g.val
                  ? 'bg-[#D4AF37] text-[#080808] font-bold border-[#D4AF37] shadow-md'
                  : 'bg-[#151515] text-[#9A9A9A] border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* CONDITIONNEMENT */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold block mb-2.5">
          Conditionnement
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { val: 'all', label: 'Tous' },
            { val: 'sealed', label: 'Flacon Scellé' },
            { val: 'tester', label: 'Tester Boîte Blanche' },
            { val: 'decant', label: 'Décant Verre' },
          ].map((fmt) => (
            <button
              key={fmt.val}
              onClick={() => setSelectedFormat(fmt.val)}
              className={`text-[11px] py-2 px-2 rounded-xl border transition-all truncate ${
                selectedFormat === fmt.val
                  ? 'bg-[#D4AF37]/20 text-[#F3E5AB] font-semibold border-[#D4AF37]'
                  : 'bg-[#151515] text-[#9A9A9A] border-white/10 hover:border-white/25 hover:text-white'
              }`}
            >
              {fmt.label}
            </button>
          ))}
        </div>
      </div>

      {/* MARQUES */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold block mb-2.5">
          Maisons &amp; Marques
        </label>
        <div className="space-y-1 max-h-52 overflow-y-auto pr-1">
          <button
            onClick={() => setSelectedBrand('all')}
            className={`w-full text-left text-xs px-3 py-2 rounded-xl transition-colors flex justify-between ${
              selectedBrand === 'all'
                ? 'bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold border border-[#D4AF37]/30'
                : 'text-[#9A9A9A] hover:bg-white/5 hover:text-white'
            }`}
          >
            <span>Toutes les marques</span>
            <span className="text-[10px] opacity-60">({products.length})</span>
          </button>
          {brands.map((b) => {
            const count = products.filter((p) => p.brand === b).length;
            return (
              <button
                key={b}
                onClick={() => setSelectedBrand(b)}
                className={`w-full text-left text-xs px-3 py-2 rounded-xl transition-colors flex justify-between ${
                  selectedBrand === b
                    ? 'bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold border border-[#D4AF37]/30'
                    : 'text-[#9A9A9A] hover:bg-white/5 hover:text-white'
                }`}
              >
                <span className="truncate">{b}</span>
                <span className="text-[10px] opacity-50">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CONCENTRATION */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold block mb-2.5">
          Concentration
        </label>
        <div className="space-y-1">
          <button
            onClick={() => setSelectedConcentration('all')}
            className={`w-full text-left text-xs px-3 py-2 rounded-xl transition-colors ${
              selectedConcentration === 'all'
                ? 'bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold'
                : 'text-[#9A9A9A] hover:bg-white/5 hover:text-white'
            }`}
          >
            Toutes les concentrations
          </button>
          {concentrations.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedConcentration(c)}
              className={`w-full text-left text-xs px-3 py-2 rounded-xl transition-colors ${
                selectedConcentration === c
                  ? 'bg-[#D4AF37]/15 text-[#F3E5AB] font-semibold'
                  : 'text-[#9A9A9A] hover:bg-white/5 hover:text-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* VOLUME (ML) */}
      <div>
        <label className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold block mb-2.5">
          Volume (ml)
        </label>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedVolume(null)}
            className={`text-[10px] px-2.5 py-1.5 rounded-lg border transition-colors ${
              selectedVolume === null
                ? 'bg-[#D4AF37] text-[#080808] font-bold border-[#D4AF37]'
                : 'bg-[#151515] text-[#9A9A9A] border-white/10 hover:text-white'
            }`}
          >
            Tous
          </button>
          {volumes.map((vol) => (
            <button
              key={vol}
              onClick={() => setSelectedVolume(vol)}
              className={`text-[10px] px-2.5 py-1.5 rounded-lg border transition-colors ${
                selectedVolume === vol
                  ? 'bg-[#D4AF37] text-[#080808] font-bold border-[#D4AF37]'
                  : 'bg-[#151515] text-[#9A9A9A] border-white/10 hover:text-white'
              }`}
            >
              {vol}ml
            </button>
          ))}
        </div>
      </div>

      {/* PRIX MAXIMUM SLIDER */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-bold">
            Budget Maximum
          </label>
          <span className="text-xs font-serif font-bold text-[#F3E5AB]">
            {formatDZD(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={4000}
          max={80000}
          step={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full luxury-slider"
        />
      </div>

      {/* EN STOCK UNIQUEMENT */}
      <label className="pt-3 border-t border-white/10 flex items-center justify-between cursor-pointer">
        <span className="text-xs text-white/85 font-medium">En stock uniquement</span>
        <input
          type="checkbox"
          checked={onlyInStock}
          onChange={(e) => setOnlyInStock(e.target.checked)}
          className="w-4 h-4 accent-[#D4AF37] rounded"
        />
      </label>
    </div>
  );

  return (
    <div className="bg-[#080808] min-h-screen text-[#F8F8F8] py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* HEADER & TITLE */}
      <div className="mb-8 border-b border-white/5 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D4AF37] font-semibold">
            <Sparkles className="w-4 h-4" />
            <span>Haute Parfumerie &bull; Collection Intégrale</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl text-white font-bold mt-2">
            Catalogue des Parfums d&apos;Exception
          </h1>
          <p className="text-xs sm:text-sm text-[#9A9A9A] mt-1.5 max-w-2xl">
            Flacons scellés 100% authentiques, testeurs d&apos;origine et décants en verre. Expédition rapide sur les 58 Wilayas.
          </p>
        </div>

        <span className="text-xs text-[#F3E5AB] bg-[#141414] border border-[#D4AF37]/30 px-3.5 py-1.5 rounded-full w-fit font-medium">
          {filteredProducts.length} création{filteredProducts.length > 1 ? 's' : ''} disponible{filteredProducts.length > 1 ? 's' : ''}
        </span>
      </div>

      {/* TOP CONTROL BAR */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5 bg-[#101010] p-3.5 rounded-2xl border border-white/10 mb-7 shadow-lg">
        {/* SEARCH BAR */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher par parfum, maison, note (oud, vanille, safran...)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#171717] border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        <div className="flex items-center gap-2.5">
          {/* MOBILE FILTER TRIGGER */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-[#171717] hover:bg-[#1E1E1E] border border-[#D4AF37]/35 rounded-xl text-xs font-semibold text-[#F3E5AB] transition-colors"
          >
            <Filter className="w-4 h-4 text-[#D4AF37]" />
            <span>Filtres</span>
          </button>

          {/* SORT DROPDOWN */}
          <div className="flex items-center gap-2 flex-1 sm:flex-initial">
            <span className="text-xs text-[#9A9A9A] hidden sm:inline">Trier :</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full sm:w-auto bg-[#171717] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            >
              <option value="featured">Coups de Cœur &amp; Sélection</option>
              <option value="newest">Nouveautés Récentes</option>
              <option value="price-asc">Prix : Croissant</option>
              <option value="price-desc">Prix : Décroissant</option>
            </select>
          </div>
        </div>
      </div>

      {/* ACTIVE FILTERS CHIPS */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-[10px] text-[#9A9A9A] uppercase tracking-[0.18em]">
            Filtres actifs :
          </span>
          {selectedBrand !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs text-[#F3E5AB]">
              Marque : {selectedBrand}
              <button onClick={() => setSelectedBrand('all')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {selectedGender !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs text-[#F3E5AB] capitalize">
              Genre : {selectedGender}
              <button onClick={() => setSelectedGender('all')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {selectedFormat !== 'all' && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs text-[#F3E5AB] capitalize">
              Format : {selectedFormat}
              <button onClick={() => setSelectedFormat('all')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {selectedVolume !== null && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs text-[#F3E5AB]">
              Volume : {selectedVolume}ml
              <button onClick={() => setSelectedVolume(null)} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs text-[#D4AF37] hover:underline ml-2"
          >
            <RotateCcw className="w-3 h-3" /> Réinitialiser tout
          </button>
        </div>
      )}

      {/* MAIN LAYOUT: SIDEBAR + GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* DESKTOP SIDEBAR FILTERS */}
        <aside className="hidden lg:block bg-[#0E0E0E] p-6 rounded-2xl border border-white/10 h-fit sticky top-24">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
              <h3 className="font-serif text-sm uppercase tracking-wider font-bold text-white">
                Filtrer
              </h3>
            </div>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-[11px] text-[#D4AF37] hover:underline"
              >
                Réinitialiser
              </button>
            )}
          </div>
          {renderFiltersBody()}
        </aside>

        {/* PRODUCTS RESULTS GRID */}
        <main className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="p-12 text-center bg-[#101010] rounded-3xl border border-white/10 space-y-4">
              <Sparkles className="w-9 h-9 text-[#D4AF37]/50 mx-auto" />
              <h3 className="font-serif text-xl text-white font-bold">
                Aucun parfum ne correspond à vos critères
              </h3>
              <p className="text-xs text-[#9A9A9A] max-w-sm mx-auto leading-relaxed">
                Essayez d&apos;élargir vos filtres ou contactez Redouane sur WhatsApp pour commander un flacon rare sur-mesure.
              </p>
              <button
                onClick={resetFilters}
                className="gold-button py-3 px-6 rounded-xl text-xs uppercase tracking-widest"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <PerfumeCard
                  key={product.id}
                  product={product}
                  onQuickView={(p) => setQuickViewProduct(p)}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* MOBILE FILTER DRAWER */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="relative w-full max-w-xs h-full bg-[#0C0C0C] border-r border-[#D4AF37]/30 flex flex-col justify-between shadow-2xl"
            >
              <div className="p-5 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
                  <span className="font-serif text-sm uppercase tracking-wider font-bold text-white">
                    Filtres Catalogue
                  </span>
                </div>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5">{renderFiltersBody()}</div>

              <div className="p-4 border-t border-white/10 bg-[#101010] flex gap-2.5">
                <button
                  onClick={resetFilters}
                  className="px-4 py-3 rounded-xl bg-[#181818] text-xs text-white/75 border border-white/10"
                >
                  Effacer
                </button>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="flex-1 gold-button py-3 rounded-xl text-xs uppercase tracking-wider"
                >
                  Voir {filteredProducts.length} Parfum{filteredProducts.length > 1 ? 's' : ''}
                </button>
              </div>
            </motion.div>
          </div>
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

export default function CataloguePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#080808] p-10 text-center text-[#D4AF37]">
          Chargement du catalogue de luxe...
        </div>
      }
    >
      <CatalogueContent />
    </Suspense>
  );
}
