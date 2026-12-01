import type { Metadata } from "next";
import { legal, site } from "@/lib/site";

export const metadata: Metadata = { title: "Conditions générales de vente" };

export default function CGV() {
  return (
    <section className="wrap py-14">
      <h1 className="mb-8 text-4xl font-extrabold">Conditions générales de vente</h1>
      <div className="prose-legal">
        <p>Les présentes conditions s’appliquent à toute commande passée sur ce site auprès de {legal.ownerName}, {legal.status} (SIRET {legal.siret}).</p>
        <h2>1. Prix</h2>
        <p>Les prix sont indiqués en euros, toutes taxes comprises ({legal.vatMention}). La livraison en France métropolitaine est offerte.</p>
        <h2>2. Commande et paiement</h2>
        <p>La commande est ferme après paiement sur la page sécurisée de Stripe. Un reçu est envoyé par e-mail.</p>
        <h2>3. Livraison</h2>
        <p>Délai indicatif de {site.delivery.minDays} à {site.delivery.maxDays} jours ouvrés. Un numéro de suivi est envoyé dès l’expédition. Si la livraison dépasse 30 jours, vous pouvez annuler la commande et être remboursé intégralement (article L216-6 du Code de la consommation).</p>
        <h2>4. Droit de rétractation</h2>
        <p>Vous disposez de 14 jours à compter de la réception pour vous rétracter sans motif (articles L221-18 et suivants du Code de la consommation), en écrivant à {legal.email}. Les frais de retour sont à votre charge. Le remboursement intervient sous 14 jours après réception du produit retourné, avec le même moyen de paiement.</p>
        <h2>5. Garanties</h2>
        <p>Le produit bénéficie de la garantie légale de conformité de 2 ans (articles L217-3 et suivants du Code de la consommation) et de la garantie des vices cachés (articles 1641 et suivants du Code civil).</p>
        <h2>6. Données personnelles</h2>
        <p>Voir notre page Confidentialité.</p>
        <h2>7. Médiation et litiges</h2>
        <p>En cas de litige, contactez-nous d’abord à {legal.email}. À défaut d’accord, vous pouvez recourir gratuitement au médiateur de la consommation : {legal.mediator}. Le droit français s’applique.</p>
      </div>
    </section>
  );
}
