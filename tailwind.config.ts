import type { Config } from "tailwindcss";

// Les couleurs viennent des variables CSS de app/globals.css (charte Lisso),
// ce qui permet au thème sombre de fonctionner automatiquement.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        vert: "rgb(var(--vert) / <alpha-value>)",
        "vert-ink": "rgb(var(--vert-ink) / <alpha-value>)",
        jaune: "rgb(var(--jaune) / <alpha-value>)",
        "jaune-ink": "rgb(var(--jaune-ink) / <alpha-value>)",
        velours: "rgb(var(--velours) / <alpha-value>)",
        pelage: "rgb(var(--pelage) / <alpha-value>)",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', '"Segoe UI"', "system-ui", "sans-serif"],
        sans: ['"DM Sans Variable"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
        mono: ['"DM Mono"', "ui-monospace", "Menlo", "monospace"],
      },
      maxWidth: { site: "1120px" },
    },
  },
  plugins: [],
};

export default config;
