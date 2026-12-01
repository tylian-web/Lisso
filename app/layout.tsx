import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";
import { GoogleTag } from "@/components/GoogleTag";
import { GoogleTagInit } from "@/components/GoogleTagInit";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "lisso · Rouleau anti-poils réutilisable", template: "%s · lisso" },
  description:
    "Le rouleau qui enlève les poils de chien et de chat sur le canapé, le lit et la voiture. Sans recharge, sans pile. Livraison offerte.",
  openGraph: { title: "lisso · Le canapé sans poils", locale: "fr_FR", type: "website" },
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
