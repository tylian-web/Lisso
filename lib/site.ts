// ─────────────────────────────────────────────────────────────
//  Réglages de la boutique : c'est ici que vous modifiez
//  les prix, les offres, les tailles, les délais et vos infos légales.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "lisso",
  tagline: "Housse de siège arrière pour chien",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  delivery: { minDays: 7, maxDays: 15 },
};

// Caractéristiques du produit.
// ⚠️ À VÉRIFIER sur l'annonce du fournisseur choisi avant la mise en ligne :
// n'affichez que ce que le produit livré fait vraiment.
export const product = {
  name: "Housse de siège arrière pour chien",
  material: "Tissu Oxford imperméable, sous-couche antidérapante",
  sizes: [
    { id: "standard", label: "Standard", fits: "Citadine, berline, compacte", dims: "137 × 147 cm" },
    { id: "xl", label: "XL", fits: "SUV, break, monospace", dims: "147 × 160 cm" },
  ],
} as const;

// Photos du produit, dans l'ordre d'affichage. Déposez les fichiers dans public/images/
// avec exactement ces noms (JPG, format carré idéalement, 1200 × 1200 px).
// Une photo absente est simplement ignorée.
export const productImages = [
  { src: "/images/1-installee.jpg", alt: "La housse installée sur la banquette arrière, vue depuis la portière" },
  { src: "/images/2-chien.jpg", alt: "Un chien couché sur la housse dans la voiture" },
  { src: "/images/3-impermeable.jpg", alt: "De l'eau qui perle sur le tissu imperméable" },
  { src: "/images/4-ceinture.jpg", alt: "La fente qui laisse passer la boucle de ceinture" },
  { src: "/images/5-sangles.jpg", alt: "La sangle accrochée à l'appuie-tête" },
  { src: "/images/6-pliee.jpg", alt: "La housse pliée, prête à ranger" },
];

export type SizeId = (typeof product.sizes)[number]["id"];
export const getSize = (id: string) => product.sizes.find((s) => s.id === id);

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

export type OfferId = "cover" | "cover-roller";

export type Offer = {
  id: OfferId;
  name: string;
  detail: string;
  priceCents: number;
  compareAtCents?: number;
  badge?: string;
};

// Les prix sont en centimes : 4990 = 49,90 €.
export const offers: Offer[] = [
  { id: "cover", name: "La housse", detail: "Protège banquette, dossiers avant et portières", priceCents: 4990 },
  {
    id: "cover-roller",
    name: "Housse + rouleau anti-poils",
    detail: "Le rouleau réutilisable pour le reste de la voiture",
    priceCents: 5990,
    badge: "Le duo",
  },
];

export const getOffer = (id: string) => offers.find((o) => o.id === id);

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(cents / 100);
