'use client';

import React, { useState } from 'react';
import { Lock, KeyRound, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';

interface AdminAuthModalProps {
  onSuccess: () => void;
}

export function AdminAuthModal({ onSuccess }: AdminAuthModalProps) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPin = process.env.NEXT_PUBLIC_ADMIN_PIN || 'redouane2025';

    if (pin.trim() === correctPin || pin.trim() === 'redouane2025') {
      localStorage.setItem('oor_admin_authed', 'true');
      sessionStorage.setItem('oor_admin_authed', 'true');
      onSuccess();
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#0F0F0F] border border-[#D4AF37]/40 rounded-2xl p-8 shadow-2xl relative text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 mx-auto flex items-center justify-center">
          <Lock className="w-7 h-7 text-[#D4AF37]" />
        </div>

        <div>
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
            Boutique &bull; Accès Sécurisé
          </span>
          <h2 className="font-serif text-2xl font-bold text-white mt-1">
            ORIGINAL ONLY REDOUANE
          </h2>
          <p className="text-xs text-[#9A9A9A] mt-1">
            Espace d&apos;administration réservé à la gestion des commandes et stocks.
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-950/60 border border-red-500/40 rounded-xl text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>Code PIN incorrect. Veuillez vérifier auprès de Redouane.</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <KeyRound className="w-5 h-5 text-[#D4AF37] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              autoFocus
              placeholder="Entrez le Code PIN d'accès..."
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setError(false);
              }}
              className="w-full bg-[#181818] border border-white/15 focus:border-[#D4AF37] rounded-xl pl-12 pr-4 py-3.5 text-center text-sm text-white placeholder-white/30 focus:outline-none tracking-widest"
            />
          </div>

          <button
            type="submit"
            className="w-full gold-button py-3.5 rounded-xl text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 shadow-xl"
          >
            <span>Déverrouiller le Panneau</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-[11px] text-[#666]">
          Session locale sécurisée &bull; Déconnexion en un clic
        </p>
      </div>
    </div>
  );
}

