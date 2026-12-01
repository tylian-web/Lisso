import Script from "next/script";

// Doit s'exécuter AVANT le script Google : tout est refusé par défaut
// tant que le visiteur n'a pas cliqué sur « Accepter ».
export function GoogleTagInit() {
  const id = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
  if (!id) return null;
  return (
    <Script id="gtag-consent" strategy="beforeInteractive">{`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      window.gtag = gtag;
      var saved = null;
      try { saved = localStorage.getItem("lisso-consent"); } catch (e) {}
      var c = saved === "granted" ? "granted" : "denied";
      gtag("consent", "default", {
        ad_storage: c, ad_user_data: c, ad_personalization: c, analytics_storage: c,
        wait_for_update: 500
      });
      gtag("set", "ads_data_redaction", true);
      gtag("js", new Date());
      gtag("config", ${JSON.stringify(id)});
    `}</Script>
  );
}
