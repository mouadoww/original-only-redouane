'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Filter, 
  X, 
  SlidersHorizontal, 
  Sparkles, 
  RotateCcw,
  Search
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
  const [selectedVolume, setSelectedVolume] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number>(80000);
  const [onlyInStock, setOnlyInStock] = useState(true);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'newest'>('featured');

  // Load products on mount
  useEffect(() => {
    getProducts().then((res) => {
      if (res && res.length > 0) setProducts(res);
    });
  }, []);

  // Sync URL query params if any
  useEffect(() => {
    const genderParam = searchParams.get('gender');
    if (genderParam) setSelectedGender(genderParam);

    const brandParam = searchParams.get('brand');
    if (brandParam) {
      if (brandParam.includes(',')) {
        // Niche group
        setSelectedBrand('niche');
      } else {
        setSelectedBrand(brandParam);
      }
    }

    const sortParam = searchParams.get('sort');
    if (sortParam === 'newest') setSortBy('newest');
  }, [searchParams]);

  // Extract unique brands
  const brands = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.brand)));
    return unique.sort();
  }, [products]);

  // Concentrations
  const concentrations = [
    'Extrait de Parfum',
    'Eau de Parfum',
    'Elixir',
    'Parfum',
  ];

  // Volumes
  const volumes = [10, 50, 60, 70, 90, 100, 125, 150];

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Search query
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

        // Brand
        if (selectedBrand === 'niche') {
          const nicheBrands = ['Xerjoff', 'Maison Francis Kurkdjian', 'Creed', 'Amouage', 'Initio Parfums Privés', 'Kilian', 'Parfums de Marly'];
          if (!nicheBrands.includes(p.brand)) return false;
        } else if (selectedBrand !== 'all') {
          if (p.brand.toLowerCase() !== selectedBrand.toLowerCase()) return false;
        }

        // Gender
        if (selectedGender !== 'all') {
          if (p.gender !== selectedGender) return false;
        }

        // Concentration
        if (selectedConcentration !== 'all') {
          if (p.concentration !== selectedConcentration) return false;
        }

        // Volume
        if (selectedVolume !== null) {
          const hasVolume = p.variants.some((v) => v.volume_ml === selectedVolume);
          if (!hasVolume) return false;
        }

        // Stock
        if (onlyInStock && !p.in_stock) return false;

        // Price range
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
    selectedVolume !== null ||
    maxPrice < 80000 ||
    !onlyInStock;

  return (
    <div className="bg-[#080808] min-h-screen text-[#F8F8F8] py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* HEADER & TITLE */}
      <div className="mb-8 border-b border-white/5 pb-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
          <Sparkles className="w-4 h-4" />
          <span>Haute Parfumerie &bull; Collection Intégrale</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl text-white font-bold mt-2">
          Catalogue des Parfums d&apos;Exception
        </h1>
        <p className="text-xs text-[#9A9A9A] mt-1 max-w-2xl">
          Sélection rigoureuse de parfums 100% originaux certifiés. Explorez nos flacons scellés, testeurs d&apos;origine et décants raffinés.
        </p>
      </div>

      {/* TOP CONTROL BAR */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-[#111111] p-4 rounded-xl border border-white/5 mb-8">
        {/* SEARCH BAR */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Rechercher par parfum, marque, notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#181818] border border-white/10 rounded-lg pl-10 pr-4 py-2 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
          />
        </div>

        <div className="flex items-center gap-3">
          {/* MOBILE FILTER TRIGGER */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-[#181818] border border-white/10 rounded-lg text-xs font-semibold text-white"
          >
            <Filter className="w-4 h-4 text-[#D4AF37]" />
            <span>Filtres</span>
          </button>

          {/* SORT DROPDOWN */}
          <div className="flex items-center gap-2 flex-1 sm:flex-initial">
            <span className="text-xs text-[#9A9A9A] hidden sm:inline">Trier par :</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#181818] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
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
          <span className="text-[11px] text-[#9A9A9A] uppercase tracking-wider">Filtres actifs :</span>
          {selectedBrand !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs text-[#F3E5AB]">
              Marque : {selectedBrand}
              <button onClick={() => setSelectedBrand('all')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {selectedGender !== 'all' && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs text-[#F3E5AB]">
              Genre : {selectedGender}
              <button onClick={() => setSelectedGender('all')} className="hover:text-white">
                <X className="w-3 h-3" />
              </button>
            </span>
          )}
          {selectedVolume !== null && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-xs text-[#F3E5AB]">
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
        <aside className="hidden lg:block space-y-6 bg-[#0E0E0E] p-6 rounded-2xl border border-white/5 h-fit sticky top-24">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" />
              <h3 className="font-serif text-sm uppercase tracking-wider font-bold text-white">
                Filtrer la Collection
              </h3>
            </div>
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="text-[11px] text-[#D4AF37] hover:underline"
              >
                Effacer
              </button>
            )}
          </div>

          {/* GENRE */}
          <div>
            <label className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block mb-2.5">
              Genre
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {['all', 'homme', 'femme', 'mixte'].map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGender(g)}
                  className={`text-[11px] py-1.5 px-2 rounded-lg border transition-all uppercase ${
                    selectedGender === g
                      ? 'bg-[#D4AF37] text-black font-bold border-[#D4AF37]'
                      : 'bg-[#141414] text-[#9A9A9A] border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {g === 'all' ? 'Tous' : g}
                </button>
              ))}
            </div>
          </div>

          {/* MARQUES */}
          <div>
            <label className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block mb-2.5">
              Maisons & Marques
            </label>
            <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
              <button
                onClick={() => setSelectedBrand('all')}
                className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors flex justify-between ${
                  selectedBrand === 'all'
                    ? 'bg-[#D4AF37]/15 text-[#D4AF37] font-semibold'
                    : 'text-[#9A9A9A] hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>Toutes les marques</span>
                <span>({products.length})</span>
              </button>
              {brands.map((b) => {
                const count = products.filter((p) => p.brand === b).length;
                return (
                  <button
                    key={b}
                    onClick={() => setSelectedBrand(b)}
                    className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors flex justify-between ${
                      selectedBrand === b
                        ? 'bg-[#D4AF37]/15 text-[#D4AF37] font-semibold'
                        : 'text-[#9A9A9A] hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{b}</span>
                    <span className="text-[10px] text-white/40">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CONCENTRATION */}
          <div>
            <label className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block mb-2.5">
              Concentration
            </label>
            <div className="space-y-1">
              <button
                onClick={() => setSelectedConcentration('all')}
                className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors ${
                  selectedConcentration === 'all'
                    ? 'bg-[#D4AF37]/15 text-[#D4AF37] font-semibold'
                    : 'text-[#9A9A9A] hover:bg-white/5 hover:text-white'
                }`}
              >
                Toutes les concentrations
              </button>
              {concentrations.map((c) => (
                <button
                  key={c}
                  onClick={() => setSelectedConcentration(c)}
                  className={`w-full text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors ${
                    selectedConcentration === c
                      ? 'bg-[#D4AF37]/15 text-[#D4AF37] font-semibold'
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
            <label className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block mb-2.5">
              Volume du Flacon (ml)
            </label>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setSelectedVolume(null)}
                className={`text-[10px] px-2.5 py-1 rounded-md border ${
                  selectedVolume === null
                    ? 'bg-[#D4AF37] text-black font-bold border-[#D4AF37]'
                    : 'bg-[#141414] text-[#9A9A9A] border-white/10'
                }`}
              >
                Tous
              </button>
              {volumes.map((vol) => (
                <button
                  key={vol}
                  onClick={() => setSelectedVolume(vol)}
                  className={`text-[10px] px-2.5 py-1 rounded-md border ${
                    selectedVolume === vol
                      ? 'bg-[#D4AF37] text-black font-bold border-[#D4AF37]'
                      : 'bg-[#141414] text-[#9A9A9A] border-white/10'
                  }`}
                >
                  {vol}ml
                </button>
              ))}
            </div>
          </div>

          {/* PRIX MAXIMUM SLIDER */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold">
                Prix Max (DZD)
              </label>
              <span className="text-xs font-semibold text-[#F3E5AB]">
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
              className="w-full accent-[#D4AF37]"
            />
          </div>

          {/* EN STOCK UNIQUEMENT */}
          <div className="pt-2 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs text-white/80">En stock uniquement</span>
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="w-4 h-4 accent-[#D4AF37] rounded"
            />
          </div>
        </aside>

        {/* PRODUCTS RESULTS GRID */}
        <main className="lg:col-span-3">
          {filteredProducts.length === 0 ? (
            <div className="p-12 text-center bg-[#111111] rounded-2xl border border-white/5 space-y-4">
              <Sparkles className="w-8 h-8 text-[#D4AF37]/50 mx-auto" />
              <h3 className="font-serif text-lg text-white font-bold">
                Aucun parfum ne correspond à vos critères
              </h3>
              <p className="text-xs text-[#9A9A9A] max-w-sm mx-auto">
                Essayez d&apos;élargir vos filtres ou contactez-nous sur WhatsApp pour vérifier la disponibilité d&apos;un flacon spécifique.
              </p>
              <button
                onClick={resetFilters}
                className="gold-button py-2.5 px-6 rounded-lg text-xs uppercase tracking-widest font-semibold"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
    <Suspense fallback={<div className="min-h-screen bg-[#080808] p-10 text-center text-[#D4AF37]">Chargement du catalogue de luxe...</div>}>
      <CatalogueContent />
    </Suspense>
  );
}

