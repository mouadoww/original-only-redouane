import type { Metadata } from "next";
import { Cinzel, Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { CartDrawer } from "@/components/store/CartDrawer";
import { CheckoutModal } from "@/components/store/CheckoutModal";
import { MobileBottomNav } from "@/components/store/MobileBottomNav";

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ORIGINAL ONLY REDOUANE | Haute Parfumerie & Parfums de Niche 100% Authentiques en Algérie",
  description:
    "Boutique d'élite en Algérie : Parfums 100% originaux, testeurs officiels et décants de luxe. Xerjoff, Baccarat Rouge 540, Creed, Initio, Dior Elixir. Livraison 58 Wilayas et Paiement à la livraison.",
  keywords:
    "parfum algerie, parfum original algerie, xerjoff naxos algerie, baccarat rouge 540 alger, creed aventus algerie, parfum de niche algerie, livraison 58 wilayas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${cinzel.variable} ${plusJakartaSans.variable} ${cormorant.variable}`}
    >
      <body className="bg-[#080808] text-[#F8F8F8] antialiased selection:bg-[#D4AF37] selection:text-black pb-20 md:pb-0">
        <CartProvider>
          <div className="min-h-screen flex flex-col justify-between">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>

          {/* GLOBAL DRAWERS, MOBILE NAV & MODALS */}
          <MobileBottomNav />
          <CartDrawer />
          <CheckoutModal />
        </CartProvider>
      </body>
    </html>
  );
}
