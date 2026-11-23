'use client';

import React, { useState } from 'react';
import { X, Plus, Trash2, Image as ImageIcon, Sparkles, Save, ShieldCheck } from 'lucide-react';
import { Product, ProductVariant } from '@/types';
import { formatDZD } from '@/lib/utils';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface AdminProductModalProps {
  product?: Product | null;
  onClose: () => void;
  onSave: (product: Product) => void;
}

export function AdminProductModal({ product, onClose, onSave }: AdminProductModalProps) {
  const isEditing = Boolean(product);

  const [name, setName] = useState(product?.name || '');
  const [brand, setBrand] = useState(product?.brand || 'Xerjoff');
  const [slug, setSlug] = useState(product?.slug || '');
  const [gender, setGender] = useState<Product['gender']>(product?.gender || 'mixte');
  const [concentration, setConcentration] = useState<Product['concentration']>(
    product?.concentration || 'Extrait de Parfum'
  );
  const [description, setDescription] = useState(product?.description || '');
  const [topNotes, setTopNotes] = useState(product?.olfactory_pyramid?.top || '');
  const [heartNotes, setHeartNotes] = useState(product?.olfactory_pyramid?.heart || '');
  const [baseNotes, setBaseNotes] = useState(product?.olfactory_pyramid?.base || '');
  const [imageUrl, setImageUrl] = useState(product?.images[0] || '');
  const [inStock, setInStock] = useState(product ? product.in_stock : true);
  const [isFeatured, setIsFeatured] = useState(product ? product.is_featured : false);
  const [isNewArrival, setIsNewArrival] = useState(product ? product.is_new_arrival : true);

  // Dynamic Variants state
  const [variants, setVariants] = useState<ProductVariant[]>(
    product?.variants && product.variants.length > 0
      ? product.variants
      : [
          {
            id: 1,
            volume_ml: 100,
            type: 'Flacon Boîte Scellée',
            price: 32000,
            cost_price: 24000,
            stock_quantity: 5,
            sku: 'PARF-100-SEAL',
          },
        ]
  );

  const brandSuggestions = [
    'Xerjoff',
    'Maison Francis Kurkdjian',
    'Creed',
    'Dior',
    'Tom Ford',
    'Initio Parfums Privés',
    'Chanel',
    'Amouage',
    'Parfums de Marly',
    'Kilian',
    'Yves Saint Laurent',
    'Jean Paul Gaultier',
  ];

  // Auto-generate slug when name or brand changes (if new)
  const handleNameChange = (val: string) => {
    setName(val);
    if (!isEditing) {
      const generatedSlug = `${brand}-${val}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
      setSlug(generatedSlug);
    }
  };

  // Add a new variant
  const handleAddVariant = () => {
    const newId = Date.now();
    setVariants((prev) => [
      ...prev,
      {
        id: newId,
        volume_ml: 100,
        type: 'Tester Original Boîte Blanche',
        price: 28000,
        cost_price: 21000,
        stock_quantity: 3,
        sku: `VAR-${newId.toString().slice(-4)}`,
      },
    ]);
  };

  // Update variant field
  const handleUpdateVariant = (idx: number, field: keyof ProductVariant, val: any) => {
    setVariants((prev) => {
      const copy = [...prev];
      copy[idx] = { ...copy[idx], [field]: val };
      return copy;
    });
  };

  // Delete variant
  const handleDeleteVariant = (idx: number) => {
    if (variants.length <= 1) return;
    setVariants((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const finalProduct: Product = {
      id: product?.id || `prod-${Date.now()}`,
      name: name.trim(),
      brand: brand.trim(),
      slug: slug.trim() || `${brand}-${name}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      gender,
      concentration,
      description: description.trim(),
      olfactory_pyramid: {
        top: topNotes.trim(),
        heart: heartNotes.trim(),
        base: baseNotes.trim(),
      },
      images: [
        imageUrl.trim() ||
          'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop',
      ],
      in_stock: inStock,
      is_featured: isFeatured,
      is_new_arrival: isNewArrival,
      rating: product?.rating || 4.9,
      reviews_count: product?.reviews_count || 12,
      variants,
    };

    onSave(finalProduct);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="w-full max-w-4xl bg-[#0D0D0D] border border-[#D4AF37]/35 rounded-2xl shadow-2xl overflow-hidden relative">
        {/* MODAL HEADER */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
            <h2 className="font-serif text-xl font-bold text-white">
              {isEditing ? 'Modifier la Fiche Parfum' : 'Ajouter un Nouveau Parfum Original'}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/60 hover:text-white rounded-full bg-black/40 hover:bg-black/80"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* GENERAL INFO */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5">
                Marque &bull; Maison *
              </label>
              <input
                type="text"
                list="brands-list"
                required
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full bg-[#161616] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
              />
              <datalist id="brands-list">
                {brandSuggestions.map((b) => (
                  <option key={b} value={b} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5">
                Nom du Parfum *
              </label>
              <input
                type="text"
                required
                placeholder="Ex: Naxos, Baccarat Rouge 540..."
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                className="w-full bg-[#161616] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="text-xs text-[#9A9A9A] uppercase tracking-wider block mb-1.5">
                Slug URL (Identifiant Unique)
              </label>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full bg-[#161616] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white/70 focus:outline-none font-mono"
              />
            </div>
          </div>

          {/* GENDER & CONCENTRATION */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5">
                Catégorie Cible *
              </label>
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value as any)}
                className="w-full bg-[#161616] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
              >
                <option value="mixte">Mixte / Unisexe (Niche)</option>
                <option value="homme">Pour Homme</option>
                <option value="femme">Pour Femme</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5">
                Concentration *
              </label>
              <select
                value={concentration}
                onChange={(e) => setConcentration(e.target.value as any)}
                className="w-full bg-[#161616] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
              >
                <option value="Extrait de Parfum">Extrait de Parfum</option>
                <option value="Eau de Parfum">Eau de Parfum</option>
                <option value="Elixir">Elixir</option>
                <option value="Parfum">Parfum</option>
                <option value="Eau de Toilette">Eau de Toilette</option>
              </select>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div>
            <label className="text-xs text-[#9A9A9A] uppercase tracking-wider block mb-1.5">
              Description Olfactive &amp; Histoire
            </label>
            <textarea
              rows={3}
              placeholder="Décrivez l'esprit du parfum, sa noblesse et son sillage..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#161616] border border-white/15 focus:border-[#D4AF37] rounded-xl p-3 text-xs text-white focus:outline-none"
            />
          </div>

          {/* PYRAMIDE OLFACTIVE */}
          <div className="p-4 bg-[#141414] rounded-xl border border-white/5 space-y-3">
            <span className="text-xs uppercase tracking-wider text-[#D4AF37] font-semibold block">
              Notes de la Pyramide Olfactive
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-[#9A9A9A] block mb-1">Notes de Tête :</label>
                <input
                  type="text"
                  placeholder="Ex: Bergamote, Safran..."
                  value={topNotes}
                  onChange={(e) => setTopNotes(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#9A9A9A] block mb-1">Notes de Cœur :</label>
                <input
                  type="text"
                  placeholder="Ex: Lavande, Jasmin..."
                  value={heartNotes}
                  onChange={(e) => setHeartNotes(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-[#9A9A9A] block mb-1">Notes de Fond :</label>
                <input
                  type="text"
                  placeholder="Ex: Tabac, Vanille, Ambre..."
                  value={baseNotes}
                  onChange={(e) => setBaseNotes(e.target.value)}
                  className="w-full bg-[#181818] border border-white/10 rounded-lg p-2 text-xs text-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* IMAGE URL & PREVIEW */}
          <div>
            <label className="text-xs text-[#D4AF37] uppercase tracking-wider font-semibold block mb-1.5">
              URL Image HD du Parfum
            </label>
            <div className="flex gap-3 items-center">
              <input
                type="url"
                placeholder="https://..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="flex-1 bg-[#161616] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none"
              />
              {imageUrl && (
                <div className="w-12 h-12 rounded-lg bg-black border border-white/20 overflow-hidden flex-shrink-0">
                  <img src={imageUrl} alt="" className="w-full h-full object-cover" />
                </div>
              )}
            </div>
          </div>

          {/* DYNAMIC VARIANTS MANAGER */}
          <div className="p-4 bg-[#141414] rounded-2xl border border-[#D4AF37]/30 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-serif text-sm font-bold text-white">
                  Gestionnaire des Formats &amp; Variantes
                </h4>
                <p className="text-[11px] text-[#9A9A9A]">
                  Ajoutez plusieurs volumes (ex: 100ml scellé, testeur boîte blanche, décant 10ml) avec leurs prix respectifs.
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddVariant}
                className="gold-button-outline px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter Format</span>
              </button>
            </div>

            <div className="space-y-3">
              {variants.map((v, idx) => (
                <div
                  key={v.id || idx}
                  className="p-3.5 bg-[#181818] rounded-xl border border-white/10 grid grid-cols-1 sm:grid-cols-6 gap-2.5 items-center text-xs"
                >
                  {/* VOLUME */}
                  <div>
                    <label className="text-[10px] text-[#9A9A9A] block mb-1">Volume (ml)</label>
                    <input
                      type="number"
                      value={v.volume_ml}
                      onChange={(e) => handleUpdateVariant(idx, 'volume_ml', Number(e.target.value))}
                      className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-white font-mono"
                    />
                  </div>

                  {/* TYPE */}
                  <div className="sm:col-span-2">
                    <label className="text-[10px] text-[#9A9A9A] block mb-1">Conditionnement</label>
                    <select
                      value={v.type}
                      onChange={(e) => handleUpdateVariant(idx, 'type', e.target.value)}
                      className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-white"
                    >
                      <option value="Flacon Boîte Scellée">Flacon Boîte Scellée</option>
                      <option value="Tester Original Boîte Blanche">Tester Original Boîte Blanche</option>
                      <option value="Décant Flacon Verre">Décant Flacon Verre</option>
                      <option value="Coffret Collector">Coffret Collector</option>
                    </select>
                  </div>

                  {/* PRIX VENTE */}
                  <div>
                    <label className="text-[10px] text-[#D4AF37] block mb-1 font-semibold">Prix Vente (DZD)</label>
                    <input
                      type="number"
                      value={v.price}
                      onChange={(e) => handleUpdateVariant(idx, 'price', Number(e.target.value))}
                      className="w-full bg-black/60 border border-[#D4AF37]/40 rounded-lg p-2 text-[#F3E5AB] font-mono font-bold"
                    />
                  </div>

                  {/* COÛT ACHAT */}
                  <div>
                    <label className="text-[10px] text-[#9A9A9A] block mb-1">Coût Achat</label>
                    <input
                      type="number"
                      value={v.cost_price || 0}
                      onChange={(e) => handleUpdateVariant(idx, 'cost_price', Number(e.target.value))}
                      className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-white/80 font-mono"
                    />
                  </div>

                  {/* STOCK & DELETE */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1">
                      <label className="text-[10px] text-[#9A9A9A] block mb-1">Stock</label>
                      <input
                        type="number"
                        value={v.stock_quantity}
                        onChange={(e) => handleUpdateVariant(idx, 'stock_quantity', Number(e.target.value))}
                        className="w-full bg-black/60 border border-white/10 rounded-lg p-2 text-white font-mono"
                      />
                    </div>
                    {variants.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleDeleteVariant(idx)}
                        className="mt-4 p-2 text-white/40 hover:text-red-400"
                        title="Supprimer ce format"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* TOGGLES */}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37] rounded"
              />
              <span>Disponible en stock</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37] rounded"
              />
              <span>Mettre en vedette (Coup de Cœur)</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-white cursor-pointer">
              <input
                type="checkbox"
                checked={isNewArrival}
                onChange={(e) => setIsNewArrival(e.target.checked)}
                className="w-4 h-4 accent-[#D4AF37] rounded"
              />
              <span>Nouveauté Récente</span>
            </label>
          </div>

          {/* ACTION BUTTONS */}
          <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-[#161616] text-white/70 hover:text-white text-xs uppercase tracking-wider"
            >
              Annuler
            </button>

            <button
              type="submit"
              className="gold-button px-6 py-2.5 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{isEditing ? 'Enregistrer les Modifications' : 'Publier le Parfum'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

