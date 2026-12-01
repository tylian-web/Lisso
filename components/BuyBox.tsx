"use client";

import { useState } from "react";
import { offers, product, formatPrice, site, type OfferId, type SizeId } from "@/lib/site";

export function BuyBox() {
  const [size, setSize] = useState<SizeId>("standard");
  const [selected, setSelected] = useState<OfferId>("cover");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const offer = offers.find((o) => o.id === selected)!;

  async function checkout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ offer: selected, size }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error ?? "Le paiement n’a pas pu démarrer.");
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Le paiement n’a pas pu démarrer.");
      setLoading(false);
    }
  }

  return (
    <div id="commander" className="flex scroll-mt-6 flex-col gap-5">
      <fieldset className="flex flex-col gap-2.5">
        <legend className="eyebrow mb-2.5">1. Votre voiture</legend>
        <div className="grid grid-cols-2 gap-2.5">
          {product.sizes.map((s) => (
            <label
              key={s.id}
              htmlFor={`size-${s.id}`}
              className={`flex cursor-pointer flex-col gap-0.5 rounded-2xl border-2 bg-surface px-4 py-3 transition ${
                size === s.id ? "border-vert" : "border-line hover:border-muted/40"
              }`}
            >
              <input
                type="radio" name="size" id={`size-${s.id}`} value={s.id}
                checked={size === s.id} onChange={() => setSize(s.id)} className="sr-only"
              />
              <span className="font-bold">{s.label}</span>
              <span className="text-sm text-muted">{s.fits}</span>
              <span className="font-mono text-xs text-muted">{s.dims}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2.5">
        <legend className="eyebrow mb-2.5">2. Votre offre</legend>
        {offers.map((o) => (
          <label
            key={o.id}
            htmlFor={`offer-${o.id}`}
            className={`flex cursor-pointer items-center gap-3.5 rounded-2xl border-2 bg-surface px-4 py-3.5 transition ${
              selected === o.id ? "border-vert" : "border-line hover:border-muted/40"
            }`}
          >
            <input
              type="radio" name="offer" id={`offer-${o.id}`} value={o.id}
              checked={selected === o.id} onChange={() => setSelected(o.id)}
              className="h-5 w-5 flex-none accent-[rgb(var(--vert))]"
            />
            <span className="min-w-0">
              <span className="font-bold">{o.name}</span>
              {o.badge && (
                <span className="ml-2 rounded-full bg-jaune px-2 py-0.5 align-[2px] text-xs font-bold text-jaune-ink">{o.badge}</span>
              )}
              <span className="block font-mono text-xs text-muted">{o.detail}</span>
            </span>
            <span className="ml-auto whitespace-nowrap text-right font-display text-xl font-bold tabular-nums">
              {formatPrice(o.priceCents)}
              {o.compareAtCents && (
                <s className="block font-sans text-xs font-normal text-muted">{formatPrice(o.compareAtCents)}</s>
              )}
            </span>
          </label>
        ))}
      </fieldset>

      <button type="button" onClick={checkout} disabled={loading} className="btn-primary">
        {loading ? "Ouverture du paiement…" : <>Commander · {formatPrice(offer.priceCents)}</>}
      </button>

      {error && <p role="alert" className="rounded-xl bg-velours px-4 py-3 text-sm">{error}</p>}

      <ul className="grid grid-cols-1 gap-2.5 font-mono text-xs text-muted sm:grid-cols-3">
        <li className="flex gap-2"><Dot />Paiement sécurisé par Stripe</li>
        <li className="flex gap-2"><Dot />Livrée en {site.delivery.minDays} à {site.delivery.maxDays} jours ouvrés</li>
        <li className="flex gap-2"><Dot />14 jours pour changer d’avis</li>
      </ul>
    </div>
  );
}

function Dot() {
  return <span aria-hidden="true" className="mt-1 h-2 w-2 flex-none rounded-full bg-vert" />;
}
