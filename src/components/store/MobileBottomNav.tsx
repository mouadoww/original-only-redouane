'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Grid3X3, Truck, ShoppingBag, MessageSquare } from 'lucide-react';
import { useCart } from '@/lib/cart-context';
import { motion } from 'framer-motion';

export function MobileBottomNav() {
  const pathname = usePathname();
  const { totalCount, setIsCartDrawerOpen } = useCart();

  // Hide on admin cockpit and product detail page (where sticky quick-buy bar lives)
  if (pathname?.startsWith('/admin') || pathname?.startsWith('/produit/')) {
    return null;
  }

  const items = [
    { label: 'Accueil', href: '/', icon: Home },
    { label: 'Catalogue', href: '/catalogue', icon: Grid3X3 },
    { label: 'Suivi', href: '/suivi', icon: Truck },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 px-3 pb-3 pt-1 pointer-events-none print:hidden">
      <div className="pointer-events-auto mx-auto max-w-md bg-[#0C0C0C]/92 backdrop-blur-xl border border-[#D4AF37]/30 rounded-2xl shadow-[0_-8px_30px_rgba(0,0,0,0.85)] px-2 py-2 flex items-center justify-around">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center px-3 py-1 rounded-xl transition-colors ${
                isActive ? 'text-[#D4AF37]' : 'text-[#9A9A9A] hover:text-white'
              }`}
            >
              <Icon className="w-4.5 h-4.5" strokeWidth={isActive ? 2.2 : 1.7} />
              <span className="text-[10px] mt-1 font-medium tracking-wide">{item.label}</span>
              {isActive && (
                <motion.span
                  layoutId="mobileNavDot"
                  className="absolute -bottom-0.5 w-1 h-1 rounded-full bg-[#D4AF37]"
                />
              )}
            </Link>
          );
        })}

        {/* WhatsApp VIP */}
        <a
          href="https://wa.me/213555123456?text=Bonjour%20Redouane,%20j'aimerais%20un%20conseil%20parfum."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center px-3 py-1 rounded-xl text-[#25D366] hover:text-[#42eb7e] transition-colors"
        >
          <MessageSquare className="w-4.5 h-4.5" strokeWidth={1.8} />
          <span className="text-[10px] mt-1 font-medium tracking-wide">VIP</span>
        </a>

        {/* Cart Drawer Trigger */}
        <button
          onClick={() => setIsCartDrawerOpen(true)}
          className="relative flex flex-col items-center justify-center px-3.5 py-1.5 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F3E5AB]"
        >
          <div className="relative">
            <ShoppingBag className="w-4.5 h-4.5 text-[#D4AF37]" />
            {totalCount > 0 && (
              <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#D4AF37] text-[#080808] font-bold text-[9px] flex items-center justify-center">
                {totalCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-1 font-semibold tracking-wide">Panier</span>
        </button>
      </div>
    </nav>
  );
}
