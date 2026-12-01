import { offers, productImages, site } from "@/lib/site";

// Données structurées « Produit » : aident Google (Shopping, Merchant Center) à lire le prix,
// la livraison et la politique de retour directement sur la page.
export function ProductJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Lisso, housse de siège arrière pour chien",
    description: "Housse imperméable en hamac qui protège la banquette arrière, les dossiers avant et les portières des poils, de la boue et des griffes.",
    brand: { "@type": "Brand", name: "lisso" },
    image: productImages.map((i) => `${site.url}${i.src}`),
    offers: offers.map((o) => ({
      "@type": "Offer",
      name: o.name,
      price: (o.priceCents / 100).toFixed(2),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      url: `${site.url}/#commander`,
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "EUR" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: "FR" },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 3, unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: site.delivery.minDays, maxValue: site.delivery.maxDays, unitCode: "DAY" },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "FR",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 14,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/ReturnFeesCustomerResponsibility",
      },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
