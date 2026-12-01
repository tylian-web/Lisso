"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

// Balise Google Ads + bandeau cookies (Consent Mode v2, obligatoire en Europe).
// Rien n'est chargé tant que NEXT_PUBLIC_GOOGLE_ADS_ID n'est pas rempli.
// Tant que le visiteur n'a pas accepté, Google ne dépose aucun cookie publicitaire.

export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
export const STORAGE_KEY = "lisso-consent";
export const OPEN_CONSENT_EVENT = "lisso:open-consent";

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

function applyChoice(choice: Choice) {
  try { localStorage.setItem(STORAGE_KEY, choice); } catch { /* navigation privée */ }
  window.gtag?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

export function GoogleTag() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!GOOGLE_ADS_ID) return;
    if (!readChoice()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!GOOGLE_ADS_ID) return null;

  const choose = (c: Choice) => { applyChoice(c); setOpen(false); };

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`} strategy="afterInteractive" />

      {open && (
        <div
          role="dialog"
          aria-labelledby="consent-title"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(0,0,0,0.08)]"
        >
          <div className="mx-auto flex max-w-site flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <p id="consent-title" className="font-display text-lg font-bold">Un cookie pour mesurer nos pubs ?</p>
              <p className="text-sm text-muted">
                Avec votre accord, Google Ads dépose un cookie pour savoir si nos annonces mènent à une commande. Aucun cookie sans votre accord.
              </p>
            </div>
            <div className="flex flex-none gap-2">
              <button type="button" onClick={() => choose("denied")} className="rounded-xl border-2 border-line px-5 py-2.5 font-bold">
                Refuser
              </button>
              <button type="button" onClick={() => choose("granted")} className="rounded-xl border-2 border-vert bg-vert px-5 py-2.5 font-bold text-vert-ink">
                Accepter
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function ManageCookiesButton() {
  if (!GOOGLE_ADS_ID) return null;
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className="hover:text-fg">
      Gérer les cookies
    </button>
  );
}
