import { offers, formatPrice } from "@/lib/site";

// Barre fixe en bas de l'écran sur mobile : renvoie vers le choix d'offre.
export function StickyBuy() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-10 flex items-center gap-3 border-t border-line bg-surface px-4 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden">
      <span className="whitespace-nowrap font-display text-lg font-bold tabular-nums">
        dès {formatPrice(offers[0].priceCents)}
      </span>
      <a href="#commander" className="btn-primary py-3 text-base">Commander</a>
    </div>
  );
}
