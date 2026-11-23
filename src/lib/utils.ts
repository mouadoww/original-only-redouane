import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Order } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format a number into Algerian Dinar currency format (e.g. "36 000 DZD")
 */
export function formatDZD(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || isNaN(amount)) return "0 DZD";
  return new Intl.NumberFormat("fr-DZ", {
    maximumFractionDigits: 0,
  }).format(amount) + " DZD";
}

/**
 * Generate a unique high-status tracking code like "RED-9842"
 */
export function generateTrackingCode(): string {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  return `RED-${randomNum}`;
}

/**
 * Format phone number for Algeria (clean leading 0 or +213 for tel/whatsapp)
 */
export function sanitizePhoneForWhatsApp(phone: string): string {
  let cleaned = phone.replace(/[^\d+]/g, '');
  if (cleaned.startsWith('0')) {
    cleaned = '213' + cleaned.substring(1);
  } else if (cleaned.startsWith('+')) {
    cleaned = cleaned.substring(1);
  } else if (!cleaned.startsWith('213')) {
    cleaned = '213' + cleaned;
  }
  return cleaned;
}

/**
 * Generates WhatsApp URL for customer to confirm their newly placed order with the boutique
 */
export function getCustomerConfirmationWhatsAppUrl(
  order: Order,
  boutiquePhone: string = "213555123456"
): string {
  const itemsText = order.items
    .map(
      (item) =>
        `▪ *${item.quantity}x* ${item.brand} - ${item.name} (${item.volume_ml}ml - ${item.type}) : ${formatDZD(item.price * item.quantity)}`
    )
    .join('\n');

  const message = `👑 *CONFIRMATION DE COMMANDE - ORIGINAL ONLY REDOUANE* 👑
Bonjour, je viens de passer commande sur votre boutique officielle.

📌 *RÉFÉRENCE* : *${order.tracking_code}*
👤 *Client* : ${order.customer_name}
📞 *Téléphone* : ${order.customer_phone}
📍 *Wilaya* : ${order.wilaya_code} - ${order.wilaya_name}
🏘️ *Commune / Adresse* : ${order.commune}
🚚 *Mode Livraison* : ${order.delivery_type === 'domicile' ? 'À Domicile' : 'Point Relais / Stop-Desk'}

📦 *ARTICLES COMMANDÉS* :
${itemsText}

💰 *Sous-total* : ${formatDZD(order.subtotal)}
🛵 *Livraison* : ${formatDZD(order.shipping_cost)}
✨ *TOTAL NET À PAYER (COD)* : *${formatDZD(order.total_amount)}*

Prière de valider et expédier ma commande avec garantie 100% originale. Merci !`;

  return `https://wa.me/${sanitizePhoneForWhatsApp(boutiquePhone)}?text=${encodeURIComponent(message)}`;
}

/**
 * Generates WhatsApp URL for store admin to message the customer
 */
export function getAdminToCustomerWhatsAppUrl(order: Order): string {
  const message = `Bonjour ${order.customer_name},
C'est le service client de la boutique *ORIGINAL ONLY REDOUANE* ✨.

Nous vous contactons concernant votre commande *${order.tracking_code}* (${order.items.length} article(s) d'un montant total de ${formatDZD(order.total_amount)}).

Souhaitez-vous confirmer l'expédition vers *${order.commune}, Wilaya de ${order.wilaya_name}* ? 

Merci de nous répondre pour préparer votre colis original scellé.`;

  return `https://wa.me/${sanitizePhoneForWhatsApp(order.customer_phone)}?text=${encodeURIComponent(message)}`;
}

/**
 * Generate CSV for courier dispatch (Yalidine, ZR Express, EcoTrack compatible)
 */
export function generateCourierCSV(orders: Order[], courierName: string = "yalidine"): string {
  if (courierName === "yalidine") {
    const headers = [
      "Tracking_Code",
      "Nom_Destinataire",
      "Telephone_1",
      "Telephone_2",
      "Wilaya",
      "Commune",
      "Adresse",
      "Stopdesk_0_Domicile_1",
      "Montant_COD_DZD",
      "Designation_Colis",
    ];

    const rows = orders.map((o) => [
      `"${o.tracking_code}"`,
      `"${o.customer_name.replace(/"/g, '""')}"`,
      `"${o.customer_phone}"`,
      `"${o.customer_phone_alt || ''}"`,
      `"${o.wilaya_name}"`,
      `"${o.commune}"`,
      `"${o.commune}, ${o.wilaya_name}"`,
      o.delivery_type === 'domicile' ? '1' : '0',
      o.total_amount,
      `"Parfum Original (${o.items.map((i) => i.name).join(', ')})"`,
    ]);

    return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  }

  // Generic courier standard
  const genericHeaders = [
    "Reference",
    "Client",
    "Tel_1",
    "Wilaya",
    "Commune",
    "Livraison",
    "Montant_DZD",
    "Articles",
  ];
  const genericRows = orders.map((o) => [
    `"${o.tracking_code}"`,
    `"${o.customer_name.replace(/"/g, '""')}"`,
    `"${o.customer_phone}"`,
    `"${o.wilaya_name}"`,
    `"${o.commune}"`,
    `"${o.delivery_type}"`,
    o.total_amount,
    `"${o.items.map((i) => `${i.quantity}x ${i.name}`).join(' | ')}"`,
  ]);

  return [genericHeaders.join(';'), ...genericRows.map((r) => r.join(';'))].join('\n');
}

