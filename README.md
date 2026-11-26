# 👑 ORIGINAL ONLY REDOUANE — Haute Parfumerie & Parfums de Niche (Algérie)

> **"L'Excellence du Parfum 100% Authentique"** / **"Your Guarantee of Original Luxury"**

Plateforme e-commerce d'élite et système de gestion back-office (Admin Cockpit) pour la boutique de parfums de luxe et de niche **ORIGINAL ONLY REDOUANE** en Algérie.

---

## ✨ Points Clés & Architecture Technique

- **Framework**: [Next.js 15+ (App Router)](https://nextjs.org/) & React 19
- **Styling & Design System**: Tailwind CSS v4 & Lucide-React icons (Noir & Gold Luxury Aesthetic)
- **Animations**: Framer Motion (micro-interactions fluides, tiroirs coulissants, zooms immersifs)
- **Base de Données**: PostgreSQL via **Supabase** + Système de persistance résilient en mode local/hybride
- **Marché Algérien Intégré**:
  - Calculateur dynamique des frais de livraison pour les **58 Wilayas** (Domicile vs Point Relais Stop-Desk)
  - Paiement Cash à la Livraison (**Cash on Delivery - COD**) avec inspection avant paiement
  - Format monétaire **DZD (Dinar Algérien)**
  - Suivi et confirmation directe par **WhatsApp** avec messages personnalisés pré-remplis
  - Code de suivi unique pour chaque commande (ex: `RED-8419`)
  - Impression de **Bon de Livraison / Facture** au format A4/A6 avec **QR Code**
  - Export **CSV / Excel** adapté aux transporteurs express (**Yalidine Express**, **ZR Express**, **EcoTrack**)

---

## 🎨 Palette de Couleurs & Identité Visuelle

- **Fond Obsidian Profond**: `#080808`
- **Surface des Cartes Élevées**: `#111111`
- **Survol & Dialogues Modaux**: `#181818`
- **Accents Or Métallique Précieux**: `#D4AF37` / `#C5A059`
- **Reflets Or Lumineux**: `#F3E5AB`
- **Typographie Titres & Display**: Serif Élégance (`Cinzel` / `Playfair Display`)
- **Typographie Corps**: Sans-Serif Moderne & Lisible (`Plus Jakarta Sans`)

---

## 🚀 Démarrage Rapide

### 1. Installation des dépendances
```bash
npm install
```

### 2. Configuration d'environnement (`.env.local`)
Le fichier `.env.local` est déjà configuré avec les valeurs par défaut :
```env
NEXT_PUBLIC_STORE_NAME="ORIGINAL ONLY REDOUANE"
NEXT_PUBLIC_STORE_PHONE="+213 555 12 34 56"
NEXT_PUBLIC_STORE_WHATSAPP="213555123456"
NEXT_PUBLIC_ADMIN_PIN="redouane2025"

# Optionnel : Ajoutez vos identifiants Supabase réels
# NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
```

### 3. Migration Base de Données Supabase
Exécutez le script SQL complet disponible dans [`schema.sql`](./schema.sql) directement dans le **SQL Editor** de votre tableau de bord Supabase :
- Crée les tables `products`, `product_variants`, `orders`, `store_settings`
- Configure les Row-Level Security (RLS) et les buckets de stockage pour les photos de flacons
- Insère les paramètres et les politiques de sécurité

### 4. Lancement de l'Application
```bash
npm run dev
# ou en production optimisée :
npm run build && npm run start
```
L'application est accessible à l'adresse : [http://localhost:3000](http://localhost:3000)

---

## 🛡️ Espace Administration & Back-Office (`/admin`)

- **URL**: [http://localhost:3000/admin](http://localhost:3000/admin)
- **Code PIN par défaut**: `redouane2025`

### Fonctionnalités du Back-Office :
1. **Vue Globale & KPI Metrics**:
   - Chiffre d'Affaires Net (DZD)
   - Nombre de commandes et taux de livraison réussie
   - Marge bénéficiaire calculée à partir des coûts d'achat (`cost_price`)
   - Alerte rupture de stock automatique pour les flacons avec stock < 3
   - Graphique de vélocité des ventes et distribution géographique (Top Wilayas)
2. **Pipeline des Commandes & Expéditions**:
   - Filtres par état : *Nouvelles* | *Confirmées par Tél* | *En Préparation* | *Expédiées* | *Livrées* | *Annulées/Retours*
   - Appel 1-clic du client (`tel:`)
   - Envoi 1-clic d'un message WhatsApp de confirmation pré-rempli
   - Visualisation détaillée et impression de **Bon de Livraison avec QR Code**
   - Export en 1 clic au format CSV prêt pour **Yalidine Express** ou export standard
3. **Gestion des Parfums & Stocks**:
   - Injection de nouveaux parfums avec notes olfactives (Tête, Cœur, Fond)
   - Gestionnaire multi-variantes (100ml scellé, 50ml, Testeur d'origine boîte blanche, Décant de luxe en verre)
   - Bascule instantanée de la disponibilité (`in_stock`) et des coups de cœur (`is_featured`)
4. **Paramètres de la Boutique**:
   - Modification en direct du bandeau défilant d'annonces
   - Numéros de téléphone et WhatsApp de contact
   - Consultation de la grille tarifaire des 58 Wilayas

---

## 🛍️ Expérience Client & Storefront

- **Page d'Accueil (`/`)**: Hero cinématique noir & or, badges de garantie d'authenticité, sélection coups de cœur, explorateur de pyramides olfactives, et calculateur interactif de frais de port pour les 58 Wilayas.
- **Catalogue & Filtres Avancés (`/catalogue`)**: Recherche instantanée en temps réel, filtres par marque de luxe (Xerjoff, MFK, Creed, Tom Ford, Initio, Dior, Amouage, Kilian...), par genre, volume en millilitres, et curseur de prix DZD.
- **Fiche Produit Immersive (`/produit/[slug]`)**: Zoom sur flacon, sélection interactive des formats qui met à jour le prix et le stock instantanément, détails olfactifs et estimation personnalisée de livraison selon la wilaya choisie.
- **Commande 1-Clic COD (`CheckoutModal`)**: Formulaire fluide sans carte bancaire, sélection de wilaya avec commune et calcul automatique du tarif domicile / stop-desk, pluie de confettis dorés et bouton direct de confirmation WhatsApp.
- **Portail de Suivi Client (`/suivi`)**: Suivi transparent par code de référence (ex: `RED-8419`) avec étapes visuelles de préparation et d'expédition.

