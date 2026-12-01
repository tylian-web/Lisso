import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getOffer, getSize, product, site } from "@/lib/site";

// Crée une session de paiement Stripe Checkout et renvoie son URL.
// Stripe demande l'adresse de livraison, l'e-mail et le téléphone au client :
// vous retrouvez tout dans dashboard.stripe.com > Paiements.
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json(
      { error: "Le paiement n’est pas encore configuré. Ajoutez STRIPE_SECRET_KEY dans le fichier .env.local." },
      { status: 503 },
    );
  }

  const body = await req.json().catch(() => ({}));
  const offer = getOffer(String(body?.offer ?? ""));
  const size = getSize(String(body?.size ?? ""));
  if (!offer || !size) {
    return NextResponse.json({ error: "Offre ou taille inconnue." }, { status: 400 });
  }

  const stripe = new Stripe(key);
  const origin = req.headers.get("origin") ?? site.url;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: "fr",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "eur",
            unit_amount: offer.priceCents, // prix fixé côté serveur, jamais par le navigateur
            product_data: {
              name: `Lisso · ${offer.name} · taille ${size.label}`,
              description: `${product.name}, taille ${size.label} (${size.dims}, ${size.fits})`,
            },
          },
        },
      ],
      shipping_address_collection: { allowed_countries: ["FR"] },
      shipping_options: [
        {
          shipping_rate_data: {
            display_name: "Livraison offerte",
            type: "fixed_amount",
            fixed_amount: { amount: 0, currency: "eur" },
            delivery_estimate: {
              minimum: { unit: "business_day", value: site.delivery.minDays },
              maximum: { unit: "business_day", value: site.delivery.maxDays },
            },
          },
        },
      ],
      phone_number_collection: { enabled: true },
      custom_text: {
        submit: { message: `En validant, vous acceptez nos conditions générales de vente (${origin}/cgv).` },
      },
      metadata: { offer: offer.id, size: size.id },
      success_url: `${origin}/merci?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/#commander`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Erreur Stripe :", err);
    return NextResponse.json({ error: "Le paiement n’a pas pu démarrer. Réessayez dans un instant." }, { status: 500 });
  }
}
