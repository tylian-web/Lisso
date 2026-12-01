import Link from "next/link";
import type { Metadata } from "next";
import Stripe from "stripe";
import { legal, site } from "@/lib/site";
import { PurchaseConversion } from "@/components/PurchaseConversion";

export const metadata: Metadata = { title: "Merci pour votre commande", robots: { index: false } };

async function getPaidSession(id: string | undefined) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !id) return null;
  try {
    const session = await new Stripe(key).checkout.sessions.retrieve(id);
    return session.payment_status === "paid" ? session : null;
  } catch {
    return null;
  }
}

export default async function Merci({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  const session = await getPaidSession(session_id);

  return (
    <section className="wrap flex flex-col items-start gap-5 py-20">
      {session && <PurchaseConversion value={(session.amount_total ?? 0) / 100} transactionId={session.id} />}
      <p className="eyebrow">Commande confirmée</p>
      <h1 className="text-[clamp(2rem,5vw,3.2rem)] font-extrabold leading-tight">
        Merci ! Votre banquette va bientôt <span className="surligne">respirer</span>.
      </h1>
      <p className="max-w-[60ch] text-lg text-muted">
        Vous allez recevoir un reçu par e-mail{session?.customer_details?.email ? <> à <strong className="text-fg">{session.customer_details.email}</strong></> : null}.
        Votre housse arrive en {site.delivery.minDays} à {site.delivery.maxDays} jours ouvrés, et nous vous envoyons le numéro de suivi dès l’expédition.
      </p>
      <p className="text-muted">Une question ? Écrivez-nous : <span className="select-all font-medium text-fg">{legal.email}</span></p>
      <Link href="/" className="font-bold text-vert underline underline-offset-4">Retour à la boutique</Link>
    </section>
  );
}
