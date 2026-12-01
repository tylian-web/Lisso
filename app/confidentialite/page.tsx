import type { Metadata } from "next";
import { legal } from "@/lib/site";

export const metadata: Metadata = { title: "Confidentialité" };

export default function Confidentialite() {
  return (
    <section className="wrap py-14">
      <h1 className="mb-8 text-4xl font-extrabold">Confidentialité</h1>
      <div className="prose-legal">
        <h2>Données collectées</h2>
        <p>Lors d’une commande, Stripe recueille votre nom, e-mail, téléphone, adresse de livraison et vos données de paiement. Nous ne voyons jamais votre numéro de carte.</p>
        <h2>Utilisation</h2>
        <p>Ces données servent uniquement à traiter, expédier et suivre votre commande. Elles sont transmises pour cela à notre fournisseur et au transporteur. Elles sont conservées le temps imposé par les obligations comptables.</p>
        <h2>Vos droits</h2>
        <p>Vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à {legal.email}. Vous pouvez aussi saisir la CNIL (cnil.fr).</p>
        <h2>Cookies</h2>
        <p>Avec votre accord uniquement, ce site utilise un cookie Google Ads pour mesurer si nos publicités mènent à une commande. Sans votre accord, aucun cookie publicitaire n’est déposé. Vous pouvez changer d’avis à tout moment avec le lien « Gérer les cookies » en bas de page.</p>
      </div>
    </section>
  );
}
