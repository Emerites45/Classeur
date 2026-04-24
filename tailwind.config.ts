/* eslint-disable @typescript-eslint/no-require-imports */
// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}", // Vérifie bien tes chemins (app ou src/app)
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: { // <-- TRÈS IMPORTANT : tout doit être dans extend
      colors: {
        background: "#131313",
        "on-surface": "#e5e2e1", // La classe qui posait problème
        primary: {
          DEFAULT: "#ffe2a9",
          container: "#fdc003",
        },
        surface: {
          low: "#1c1b1b",
          high: "#2a2a2a",
          highest: "#353534",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;