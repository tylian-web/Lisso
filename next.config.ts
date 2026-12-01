import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Indique à Next.js que la racine du projet est ce dossier,
  // même s'il traîne d'autres package-lock.json plus haut sur le disque.
  turbopack: { root: path.join(__dirname) },
};

export default nextConfig;
