import { BuyBox } from "@/components/BuyBox";
import { SeatCoverIllustration } from "@/components/SeatCoverIllustration";
import { StickyBuy } from "@/components/StickyBuy";
import { ProductJsonLd } from "@/components/ProductJsonLd";
import { product, site } from "@/lib/site";

const steps = [
  { title: "Accrochez", text: "Passez les deux sangles du haut autour des appuie-têtes arrière, puis les deux du bas autour des appuie-têtes avant." },
  { title: "Calez", text: "Glissez les ancrages entre le dossier et l’assise de la banquette pour que la housse ne bouge pas." },
  { title: "Bouclez", text: "Faites passer les ceintures par les fentes prévues. Votre chien peut monter." },
];

const protects = ["Banquette arrière", "Dos des sièges avant", "Bas des portières", "Ceintures et boucles", "Plancher arrière"];

const reasons = [
  { title: "Imperméable", text: "Pattes mouillées, boue, bave : rien ne traverse jusqu’à la banquette. Un coup d’éponge et c’est propre." },
  { title: "En hamac", text: "Accrochée aux quatre appuie-têtes, elle forme un creux qui empêche votre chien de glisser au pied des sièges avant pendant les freinages." },
  { title: "Antidérapante", text: "La face arrière accroche le tissu ou le cuir de la banquette, la housse reste en place même avec un chien qui bouge." },
  { title: "Ceintures accessibles", text: "Des fentes laissent passer les boucles : vos passagers peuvent s’asseoir sans tout démonter." },
];

const comparison: [string, string, string][] = [
  ["Protège le dos des sièges avant", "Oui, en hamac", "Non"],
  ["Imperméable", "Oui", "Rarement"],
  ["Reste en place", "Sangles + ancrages", "Glisse"],
  ["Ceintures accessibles", "Oui", "Il faut la retirer"],
];

const faq = [
  { q: "Est-ce qu’elle va dans ma voiture ?", a: `La taille Standard (${product.sizes[0].dims}) convient à la plupart des citadines, berlines et compactes. La taille XL (${product.sizes[1].dims}) est faite pour les SUV, breaks et monospaces. Votre voiture doit avoir des appuie-têtes à l’arrière et à l’avant.` },
  { q: "Ça s’installe en combien de temps ?", a: "Une à deux minutes, sans outil. Elle s’enlève aussi vite quand vous avez besoin de la banquette pour des passagers." },
  { q: "Comment la nettoyer ?", a: "Secouez-la pour faire tomber les poils, puis passez une éponge humide. Laissez sécher à l’air libre avant de la remettre." },
  { q: "Elle convient aux sièges en cuir ?", a: "Oui. La face antidérapante protège le cuir des griffes et des frottements." },
  { q: "Quand vais-je recevoir ma commande ?", a: `Comptez ${site.delivery.minDays} à ${site.delivery.maxDays} jours ouvrés. Vous recevez un numéro de suivi par e-mail dès l’expédition.` },
  { q: "Et si elle ne me convient pas ?", a: "Vous avez 14 jours après réception pour vous rétracter. Écrivez-nous à l’adresse en bas de page. Le remboursement est fait dans les 14 jours suivant la réception du retour." },
];

export default function Home() {
  return (
    <>
      <ProductJsonLd />

      <section className="wrap grid items-center gap-8 pb-14 pt-2 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pb-20 md:pt-6">
        <div className="relative grid aspect-square max-w-full place-items-center overflow-hidden rounded-[28px] bg-velours">
          <span className="absolute left-4 top-4 rounded-full bg-jaune px-3 py-1.5 text-xs font-bold tracking-wide text-jaune-ink">
            Imperméable · En hamac
          </span>
          <SeatCoverIllustration />
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <p className="eyebrow">{site.tagline}</p>
          <h1 className="text-[clamp(2.1rem,5.5vw,3.6rem)] font-extrabold leading-[1.05] tracking-tight">
            Votre chien à l’arrière, la banquette <span className="surligne">intacte</span>.
          </h1>
          <p className="max-w-[52ch] text-lg text-muted">
            Poils, boue, griffes, pattes mouillées : la housse Lisso prend tout à la place de votre banquette.
            Elle s’accroche aux appuie-têtes en deux minutes et s’enlève aussi vite.
          </p>
          <BuyBox />
        </div>
      </section>

      <section id="installation" className="scroll-mt-4 border-y border-line bg-surface">
        <div className="wrap flex flex-col gap-8 py-16">
          <div className="flex flex-col gap-3">
            <p className="eyebrow">Installation</p>
            <h2 className="text-[clamp(1.6rem,3.5vw,2.3rem)] font-bold leading-tight">Deux minutes, sans outil.</h2>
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
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.08em] text-muted">Ce qu’elle protège</p>
            <ul className="flex flex-wrap gap-2.5">
              {protects.map((s) => (
                <li key={s} className="rounded-full border-[1.5px] border-line bg-bg px-4 py-2.5 font-medium">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="wrap flex flex-col gap-8 py-16">
        <div className="flex flex-col gap-3">
          <p className="eyebrow">Pourquoi un hamac</p>
          <h2 className="text-[clamp(1.6rem,3.5vw,2.3rem)] font-bold leading-tight">Un plaid sur la banquette, ça ne suffit pas.</h2>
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
                <th className="border-b border-line px-3.5 py-3 text-left font-medium">Housse Lisso</th>
                <th className="border-b border-line px-3.5 py-3 text-left font-medium">Plaid ou serviette</th>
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
        <p className="font-mono text-xs text-muted">Matière : {product.material}.</p>
      </section>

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
