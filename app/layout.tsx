import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { GoogleTag } from "@/components/GoogleTag";
import { GoogleTagInit } from "@/components/GoogleTagInit";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "lisso · Housse de siège arrière pour chien", template: "%s · lisso" },
  description:
    "Housse imperméable en hamac pour protéger la banquette arrière des poils, de la boue et des griffes de votre chien. Livraison offerte.",
  openGraph: { title: "lisso · La banquette arrière sans poils", locale: "fr_FR", type: "website" },
};

export const viewport: Viewport = {
  themeColor: "#0E7C6B",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <GoogleTagInit />
        <Header />
        <main>{children}</main>
        <Footer />
        <GoogleTag />
      </body>
    </html>
  );
}
