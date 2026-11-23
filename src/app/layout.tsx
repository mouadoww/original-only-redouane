import type { Metadata } from "next";
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import { Header } from "@/components/store/Header";
import { Footer } from "@/components/store/Footer";
import { CartDrawer } from "@/components/store/CartDrawer";
import { CheckoutModal } from "@/components/store/CheckoutModal";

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

export const metadata: Metadata = {
  title: "ORIGINAL ONLY REDOUANE | Haute Parfumerie & Parfums de Niche 100% Authentiques en Algérie",
  description: "Boutique d'élite en Algérie : Parfums 100% originaux, testeurs officiels et décants de luxe. Xerjoff, Baccarat Rouge 540, Creed, Initio, Dior Elixir. Livraison 58 Wilayas et Paiement à la livraison.",
  keywords: "parfum algerie, parfum original algerie, xerjoff naxos algerie, baccarat rouge 540 alger, creed aventus algerie, parfum de niche algerie, livraison 58 wilayas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${cinzel.variable} ${plusJakartaSans.variable}`}>
      <body className="bg-[#080808] text-[#F8F8F8] antialiased selection:bg-[#D4AF37] selection:text-black">
        <CartProvider>
          <div className="min-h-screen flex flex-col justify-between">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>

          {/* GLOBAL DRAWERS & MODALS */}
          <CartDrawer />
          <CheckoutModal />
        </CartProvider>
      </body>
    </html>
  );
}

