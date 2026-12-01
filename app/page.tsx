import { BuyBox } from "@/components/BuyBox";
import { RollerIllustration } from "@/components/RollerIllustration";
import { StickyBuy } from "@/components/StickyBuy";
import { ProductJsonLd } from "@/components/ProductJsonLd";
import { site } from "@/lib/site";

const steps = [
  { title: "Frottez", text: "Faites des allers-retours courts et appuyés sur le tissu. Les poils s’accrochent au rouleau et passent dans le réservoir." },
  { title: "Ouvrez", text: "Appuyez sur le bouton du réservoir. Les poils sont regroupés en un seul paquet." },
  { title: "Videz", text: "Jetez le paquet à la poubelle et refermez. Le rouleau est prêt pour la prochaine fois." },
];

const surfaces = ["Canapé en tissu", "Couette et plaid", "Tapis", "Sièges de voiture", "Panier du chien", "Fauteuil"];

const reasons = [
  { title: "Réutilisable à l’infini", text: "Un rouleau adhésif classique finit à la poubelle feuille après feuille. Lisso se vide et se réutilise." },
  { title: "Pas de batterie", text: "Aucune pièce électrique : rien à recharger, rien qui tombe en panne." },
  { title: "Léger et compact", text: "Il se range dans un tiroir ou dans la boîte à gants." },
  { title: "Facile à rincer", text: "Le réservoir se rince à l’eau claire. Laissez sécher avant de le réutiliser." },
];

const comparison: [string, string, string][] = [
  ["Recharges à acheter", "Aucune", "Oui, en continu"],
  ["Déchets", "Juste les poils", "Feuilles collantes"],
  ["Pile ou batterie", "Non", "Non"],
  ["Grandes surfaces (canapé, lit)", "Adapté", "Laborieux"],
];

const faq = [
  { q: "Ça marche sur les poils courts et fins ?", a: "Oui, c’est même là qu’il est le plus utile, car ces poils s’incrustent dans le tissu. Faites des passages courts et appuyés dans les deux sens." },
  { q: "Sur quels tissus éviter de l’utiliser ?", a: "Évitez la soie, le cachemire et les tissus très fragiles ou à fils tirés. En cas de doute, testez d’abord sur une zone cachée." },
  { q: "Ça marche sur le parquet ou le carrelage ?", a: "Non. Il est conçu pour les textiles : canapé, lit, tapis, sièges. Pour les sols durs, un aspirateur reste plus adapté." },
  { q: "Quand vais-je recevoir ma commande ?", a: `Comptez ${site.delivery.minDays} à ${site.delivery.maxDays} jours ouvrés. Vous recevez un numéro de suivi par e-mail dès l’expédition.` },
  { q: "Comment me faire rembourser ?", a: "Vous avez 14 jours après réception pour exercer votre droit de rétractation. Écrivez-nous à l’adresse en bas de page. Le remboursement est fait dans les 14 jours suivant la réception du retour, avec le même moyen de paiement." },
  { q: "Le paiement est-il sécurisé ?", a: "Oui. Le paiement se fait sur la page sécurisée de Stripe. Nous ne voyons ni ne stockons vos coordonnées bancaires." },
];

export default function Home() {
  return (
    <>
      <ProductJsonLd />
      {/* Hero + achat */}
      <section className="wrap grid items-center gap-8 pb-14 pt-2 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pb-20 md:pt-6">
        <div className="relative grid aspect-square max-w-full place-items-center overflow-hidden rounded-[28px] bg-velours">
          <span className="absolute left-4 top-4 rounded-full bg-jaune px-3 py-1.5 text-xs font-bold tracking-wide text-jaune-ink">
            Sans recharge · Sans pile
          </span>
          <RollerIllustration />
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <p className="eyebrow">{site.tagline}</p>
          <h1 className="text-[clamp(2.1rem,5.5vw,3.6rem)] font-extrabold leading-[1.05] tracking-tight">
            Le canapé <span className="surligne">sans poils</span>, en quelques allers-retours.
          </h1>
          <p className="max-w-[52ch] text-lg text-muted">
            Lisso attrape les poils de chien et de chat sur les tissus, puis les range dans son réservoir.
            Pas de feuilles adhésives à racheter, pas de pile : vous videz, et c’est reparti.
          </p>
          <BuyBox />
        </div>
      </section>

      {/* Comment ça marche */}
      <section id="comment" className="scroll-mt-4 border-y border-line bg-surface">
        <div className="wrap flex flex-col gap-8 py-16">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">Comment ça marche</p>
            <h2 className="text-[clamp(1.6rem,3.5vw,2.3rem)] font-bold leading-tight">Trois gestes, aucun consommable.</h2>
          </div>
          <ol className="grid gap-7 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-jaune font-display text-lg font-extrabold text-jaune-ink">{i + 1}</span>
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <ul aria-label="Surfaces compatibles" className="flex flex-wrap gap-2.5">
            {surfaces.map((s) => (
              <li key={s} className="rounded-full border-[1.5px] border-line bg-bg px-4 py-2.5 font-medium">{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pourquoi */}
      <section className="wrap flex flex-col gap-8 py-16">
        <div className="flex flex-col gap-3">
          <p className="eyebrow">Pourquoi celui-là</p>
          <h2 className="text-[clamp(1.6rem,3.5vw,2.3rem)] font-bold leading-tight">Moins de déchets que les rouleaux adhésifs.</h2>
        </div>
        <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="flex min-w-0 flex-col gap-1.5">
              <h3 className="text-lg font-bold">{r.title}</h3>
              <p className="text-muted">{r.text}</p>
            </div>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[460px] border-collapse text-[0.95rem]">
            <thead>
              <tr className="font-mono text-xs uppercase tracking-[0.08em] text-muted">
                <th className="border-b border-line px-3.5 py-3 text-left font-medium"><span className="sr-only">Critère</span></th>
                <th className="border-b border-line px-3.5 py-3 text-left font-medium">Lisso</th>
                <th className="border-b border-line px-3.5 py-3 text-left font-medium">Rouleau adhésif</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([label, us, them]) => (
                <tr key={label}>
                  <td className="border-b border-line px-3.5 py-3">{label}</td>
                  <td className="border-b border-line px-3.5 py-3 font-bold text-vert">{us}</td>
                  <td className="border-b border-line px-3.5 py-3">{them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Livraison */}
      <section id="livraison" className="scroll-mt-4 border-y border-line bg-surface">
        <div className="wrap flex flex-col gap-8 py-16">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">Livraison et retours</p>
            <h2 className="text-[clamp(1.6rem,3.5vw,2.3rem)] font-bold leading-tight">On vous dit les vrais délais.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [`${site.delivery.minDays} à ${site.delivery.maxDays} jours`, "Délai de livraison en jours ouvrés après la commande. Le produit est expédié depuis notre fournisseur partenaire."],
              ["Suivi", "Vous recevez un numéro de suivi par e-mail dès l’expédition, en général sous 3 jours ouvrés."],
              ["14 jours", "Pour vous rétracter après réception, sans avoir à vous justifier. Écrivez-nous et on vous explique la démarche."],
            ].map(([title, text]) => (
              <div key={title} className="flex flex-col gap-1.5 rounded-[18px] border border-line bg-bg p-5">
                <strong className="font-display text-2xl">{title}</strong>
                <p className="text-[0.93rem] text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="wrap scroll-mt-4 py-16">
        <p className="eyebrow">Questions fréquentes</p>
        <h2 className="mt-3 text-[clamp(1.6rem,3.5vw,2.3rem)] font-bold leading-tight">Avant de commander</h2>
        <div className="mt-5">
          {faq.map(({ q, a }) => (
            <details key={q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-bold [&::-webkit-details-marker]:hidden">
                {q}
                <span aria-hidden="true" className="font-display text-2xl leading-none text-vert transition group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[70ch] pb-5 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <StickyBuy />
    </>
  );
}
