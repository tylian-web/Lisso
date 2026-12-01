import type { Metadata } from "next";
import { legal } from "@/lib/site";

export const metadata: Metadata = { title: "Mentions légales" };

export default function MentionsLegales() {
  return (
    <section className="wrap py-14">
      <h1 className="mb-8 text-4xl font-extrabold">Mentions légales</h1>
      <div className="prose-legal">
        <h2>Éditeur et vendeur</h2>
        <p>{legal.ownerName}, {legal.status}, nom commercial Lisso.</p>
        <p>Adresse : {legal.address}<br />SIRET : {legal.siret}<br />E-mail : {legal.email}</p>
        <p>{legal.vatMention}.</p>
        <h2>Hébergement</h2>
        <p>{legal.host}</p>
        <h2>Propriété intellectuelle</h2>
        <p>Les textes, le logo et les illustrations de ce site appartiennent à {legal.ownerName}. Toute reproduction sans autorisation est interdite.</p>
      </div>
    </section>
  );
}
