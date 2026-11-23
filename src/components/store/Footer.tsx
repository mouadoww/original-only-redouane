'use client';

import React from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  Truck, 
  Clock, 
  Phone, 
  MapPin, 
  MessageSquare,
  Lock,
  Sparkles
} from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#070707] border-t border-[#D4AF37]/20 pt-16 pb-12 text-[#9A9A9A]">
      {/* 1. TRUST VALUE PILLARS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-b border-white/5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0F0F0F] border border-white/5">
            <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm text-white font-semibold">100% Authentique</h4>
              <p className="text-xs text-[#9A9A9A] mt-1">
                Garantie d&apos;origine certifiée sur tous nos parfums scellés et testeurs officiels.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0F0F0F] border border-white/5">
            <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 flex-shrink-0">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm text-white font-semibold">Livraison 58 Wilayas</h4>
              <p className="text-xs text-[#9A9A9A] mt-1">
                Expédition express à domicile ou en agence relais (Alger livrée en 24h).
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0F0F0F] border border-white/5">
            <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 flex-shrink-0">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm text-white font-semibold">Paiement à la Livraison</h4>
              <p className="text-xs text-[#9A9A9A] mt-1">
                Réglez en toute sécurité en espèces lors de la réception de votre commande.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0F0F0F] border border-white/5">
            <div className="p-3 rounded-lg bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 flex-shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm text-white font-semibold">Conseils & Suivi WhatsApp</h4>
              <p className="text-xs text-[#9A9A9A] mt-1">
                Une équipe de conseillers olfactifs à votre écoute 7j/7 pour vous orienter.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* BRAND COLUMN */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#D4AF37]" />
            <span className="font-serif text-lg tracking-[0.2em] font-bold text-white uppercase gold-gradient-text">
              ORIGINAL ONLY REDOUANE
            </span>
          </div>
          <p className="text-xs text-[#9A9A9A] leading-relaxed max-w-sm">
            Votre destination d&apos;exception en Algérie pour les créations olfactives les plus prestigieuses au monde : Xerjoff, Baccarat Rouge 540, Creed, Initio, Tom Ford et plus.
          </p>

          <div className="pt-2 flex items-center gap-3">
            <a
              href="https://wa.me/213555123456"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[#161616] border border-white/10 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-all"
              aria-label="WhatsApp"
            >
              <MessageSquare className="w-4 h-4" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-[#161616] border border-white/10 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-all"
              aria-label="Instagram"
            >
              <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="tel:+213555123456"
              className="p-2.5 rounded-full bg-[#161616] border border-white/10 hover:border-[#D4AF37] text-white hover:text-[#D4AF37] transition-all"
              aria-label="Téléphone"
            >
              <Phone className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* NAVIGATION LINKS */}
        <div>
          <h5 className="font-serif text-xs uppercase tracking-widest text-white font-semibold mb-4">
            Navigation
          </h5>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/catalogue" className="hover:text-[#D4AF37] transition-colors">
                Catalogue Complet
              </Link>
            </li>
            <li>
              <Link href="/catalogue?gender=homme" className="hover:text-[#D4AF37] transition-colors">
                Parfums Homme
              </Link>
            </li>
            <li>
              <Link href="/catalogue?gender=femme" className="hover:text-[#D4AF37] transition-colors">
                Parfums Femme
              </Link>
            </li>
            <li>
              <Link href="/catalogue?gender=mixte" className="hover:text-[#D4AF37] transition-colors">
                Parfums Mixtes / Niche
              </Link>
            </li>
            <li>
              <Link href="/suivi" className="hover:text-[#D4AF37] transition-colors">
                Suivi de Commande
              </Link>
            </li>
          </ul>
        </div>

        {/* MARQUES EMBLÉMATIQUES */}
        <div>
          <h5 className="font-serif text-xs uppercase tracking-widest text-white font-semibold mb-4">
            Maisons de Prestige
          </h5>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/catalogue?brand=xerjoff" className="hover:text-[#D4AF37] transition-colors">
                Xerjoff Casamorati
              </Link>
            </li>
            <li>
              <Link href="/catalogue?brand=mfk" className="hover:text-[#D4AF37] transition-colors">
                Maison Francis Kurkdjian
              </Link>
            </li>
            <li>
              <Link href="/catalogue?brand=creed" className="hover:text-[#D4AF37] transition-colors">
                House of Creed
              </Link>
            </li>
            <li>
              <Link href="/catalogue?brand=tom-ford" className="hover:text-[#D4AF37] transition-colors">
                Tom Ford Private Blend
              </Link>
            </li>
            <li>
              <Link href="/catalogue?brand=amouage" className="hover:text-[#D4AF37] transition-colors">
                Amouage Royal
              </Link>
            </li>
          </ul>
        </div>

        {/* CONTACT & BOUTIQUE */}
        <div>
          <h5 className="font-serif text-xs uppercase tracking-widest text-white font-semibold mb-4">
            Boutique & Contact
          </h5>
          <div className="space-y-3 text-xs">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
              <span>Centre Commercial El Qods, Local N°14, Chéraga, Alger</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span>+213 (0) 555 12 34 56</span>
            </p>
            <p className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#D4AF37] flex-shrink-0" />
              <span>Ouvert 7j/7 : 10h00 - 21h00</span>
            </p>
            <div className="pt-2">
              <Link
                href="/admin"
                className="text-[10px] text-[#D4AF37] uppercase tracking-widest hover:underline flex items-center gap-1"
              >
                Accès Gestionnaire Boutique &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 3. COPYRIGHT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#666]">
        <p>&copy; {new Date().getFullYear()} ORIGINAL ONLY REDOUANE. Tous droits réservés.</p>
        <p className="mt-2 sm:mt-0">
          Haute Parfumerie &bull; 100% Authenticité Garantie &bull; Expédition 58 Wilayas
        </p>
      </div>
    </footer>
  );
}

