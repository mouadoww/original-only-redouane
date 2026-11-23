'use client';

import React, { useState } from 'react';
import { 
  Edit, 
  Trash2, 
  Plus, 
  Search, 
  Sparkles, 
  Eye, 
  Star,
  CheckCircle,
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { Product } from '@/types';
import { formatDZD } from '@/lib/utils';
import Link from 'next/link';

interface AdminProductsTableProps {
  products: Product[];
  onAddProduct: () => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onToggleStock: (product: Product) => void;
  onToggleFeatured: (product: Product) => void;
}

export function AdminProductsTable({
  products,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onToggleStock,
  onToggleFeatured,
}: AdminProductsTableProps) {
  const [search, setSearch] = useState('');
  const [filterBrand, setFilterBrand] = useState('all');

  const brands = Array.from(new Set(products.map((p) => p.brand))).sort();

  const filtered = products.filter((p) => {
    if (search.trim()) {
      const q = search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.brand.toLowerCase().includes(q)) {
        return false;
      }
    }
    if (filterBrand !== 'all' && p.brand !== filterBrand) {
      return false;
    }
    return true;
  });

  return (
    <div className="bg-[#111111] border border-white/10 rounded-2xl shadow-xl overflow-hidden space-y-4">
      {/* TABLE HEADER ACTIONS */}
      <div className="p-5 sm:p-6 border-b border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-serif text-lg font-bold text-white">
            Inventaire Haute Parfumerie ({products.length} références)
          </h3>
          <p className="text-xs text-[#9A9A9A] mt-0.5">
            Gérez vos flacons, stock en boutique, testeurs et tarifs DZD.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* SEARCH */}
          <div className="relative flex-1 sm:flex-initial">
            <Search className="w-4 h-4 text-[#D4AF37] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Chercher un parfum..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-48 bg-[#181818] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
            />
          </div>

          {/* BRAND FILTER */}
          <select
            value={filterBrand}
            onChange={(e) => setFilterBrand(e.target.value)}
            className="bg-[#181818] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
          >
            <option value="all">Toutes les marques</option>
            {brands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>

          {/* ADD BUTTON */}
          <button
            onClick={onAddProduct}
            className="gold-button px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center gap-1.5 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Nouveau Parfum</span>
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-white/5 bg-[#161616] text-[#9A9A9A] uppercase tracking-wider text-[10px]">
              <th className="py-3 px-4">Parfum &amp; Maison</th>
              <th className="py-3 px-4">Formats &amp; Variantes</th>
              <th className="py-3 px-4">Prix de Vente</th>
              <th className="py-3 px-4">Stock Total</th>
              <th className="py-3 px-4 text-center">En Stock</th>
              <th className="py-3 px-4 text-center">Coup de Cœur</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filtered.map((product) => {
              const lowestPrice = Math.min(...product.variants.map((v) => v.price));
              const highestPrice = Math.max(...product.variants.map((v) => v.price));
              const totalStock = product.variants.reduce((s, v) => s + v.stock_quantity, 0);

              return (
                <tr key={product.id} className="hover:bg-white/[0.02] transition-colors">
                  {/* PRODUCT & BRAND */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-lg overflow-hidden bg-black border border-white/10 flex-shrink-0">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold block">
                          {product.brand}
                        </span>
                        <span className="font-serif font-bold text-white text-sm block">
                          {product.name}
                        </span>
                        <span className="text-[11px] text-[#9A9A9A]">
                          {product.concentration} &middot; {product.gender}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* VARIANTS */}
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {product.variants.map((v) => (
                        <span
                          key={v.id}
                          className="px-2 py-0.5 rounded bg-black/60 border border-white/10 text-[10px] text-white/80"
                        >
                          {v.volume_ml}ml ({v.stock_quantity} u.)
                        </span>
                      ))}
                    </div>
                  </td>

                  {/* PRICE RANGE */}
                  <td className="py-3.5 px-4 font-mono font-semibold text-[#F3E5AB]">
                    {lowestPrice === highestPrice
                      ? formatDZD(lowestPrice)
                      : `${formatDZD(lowestPrice)} - ${formatDZD(highestPrice)}`}
                  </td>

                  {/* STOCK LEVEL */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-1.5 font-mono">
                      {totalStock < 3 ? (
                        <span className="text-amber-400 font-bold flex items-center gap-1">
                          <AlertTriangle className="w-3.5 h-3.5" /> {totalStock} restants
                        </span>
                      ) : (
                        <span className="text-white font-medium">{totalStock} unités</span>
                      )}
                    </div>
                  </td>

                  {/* IN STOCK TOGGLE */}
                  <td className="py-3.5 px-4 text-center">
                    <button
                      onClick={() => onToggleStock(product)}
                      className={`p-1 rounded-full transition-colors ${
                        product.in_stock ? 'text-[#25D366] hover:bg-[#25D366]/10' : 'text-red-400 hover:bg-red-400/10'
                      }`}
                      title="Changer disponibilité"
                    >
                      {product.in_stock ? <CheckCircle className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    </button>
                  </td>

                  {/* FEATURED TOGGLE */}
                  <td className="py-3.5 px-4 text-center">
                    <button
                      onClick={() => onToggleFeatured(product)}
                      className={`p-1 rounded-full transition-colors ${
                        product.is_featured ? 'text-[#D4AF37] hover:bg-[#D4AF37]/10' : 'text-white/20 hover:text-white/50'
                      }`}
                      title="Activer Coup de Cœur"
                    >
                      <Star className={`w-5 h-5 ${product.is_featured ? 'fill-current' : ''}`} />
                    </button>
                  </td>

                  {/* ACTIONS */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/produit/${product.slug}`}
                        target="_blank"
                        className="p-1.5 rounded-lg bg-black/40 hover:bg-white/10 text-white/60 hover:text-white transition-colors"
                        title="Voir fiche publique"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>

                      <button
                        onClick={() => onEditProduct(product)}
                        className="p-1.5 rounded-lg bg-black/40 hover:bg-[#D4AF37]/20 text-white/60 hover:text-[#D4AF37] transition-colors"
                        title="Modifier le produit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => onDeleteProduct(product.id)}
                        className="p-1.5 rounded-lg bg-black/40 hover:bg-red-500/20 text-white/60 hover:text-red-400 transition-colors"
                        title="Supprimer du catalogue"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

