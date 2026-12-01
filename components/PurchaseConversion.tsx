"use client";

import { useEffect } from "react";
import { GOOGLE_ADS_ID } from "./GoogleTag";

// Envoie la vente à Google Ads (une seule fois par commande).
export function PurchaseConversion({ value, transactionId }: { value: number; transactionId: string }) {
  useEffect(() => {
    const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
    if (!GOOGLE_ADS_ID || !label || !window.gtag) return;
    const key = `lisso-conv-${transactionId}`;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, "1"); } catch { /* ignore */ }
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${label}`,
      value,
      currency: "EUR",
      transaction_id: transactionId,
    });
  }, [value, transactionId]);
  return null;
}
