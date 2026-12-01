// ─────────────────────────────────────────────────────────────
//  Réglages de la boutique : c'est ici que vous modifiez
//  les prix, les offres, les délais et vos infos légales.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "lisso",
  tagline: "Le rouleau anti-poils réutilisable",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  delivery: { minDays: 7, maxDays: 15 },
};

// Vos informations légales (obligatoires pour vendre en France).
// Remplacez chaque [ENTRE CROCHETS].
export const legal = {
  ownerName: "[PRÉNOM NOM]",
  status: "Entrepreneur individuel (micro-entreprise)",
  address: "[ADRESSE POSTALE]",
  siret: "[NUMÉRO SIRET]",
  email: "[VOTRE E-MAIL]",
  vatMention: "TVA non applicable, article 293 B du CGI",
  mediator: "[NOM ET SITE DU MÉDIATEUR DE LA CONSOMMATION]",
  host: "[HÉBERGEUR : nom, adresse] (ex. Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis)",
};

export type OfferId = "single" | "duo";

export type Offer = {
  id: OfferId;
  name: string;
  detail: string;
  quantity: number;
  priceCents: number;
  compareAtCents?: number;
  badge?: string;
};

// Les prix sont en centimes : 2490 = 24,90 €.
export const offers: Offer[] = [
  { id: "single", name: "1 rouleau", detail: "Pour la maison", quantity: 1, priceCents: 2490 },
  {
    id: "duo",
    name: "Lot de 2",
    detail: "Un pour la maison, un pour la voiture",
    quantity: 2,
    priceCents: 3990,
    compareAtCents: 4980,
    badge: "−20 %",
  },
];

export const getOffer = (id: string) => offers.find((o) => o.id === id);

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(cents / 100);
