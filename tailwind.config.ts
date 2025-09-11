// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./content/**/*.{mdx}"
  ],
  theme: {
    extend: {
      colors: {
        text: { base: "#111111", mute: "#666666" },
        line: "#E5E7EB",
        brand: { accent: "#10B981" },
      },
      fontSize: {
        h1: ["clamp(28px,3.5vw,42px)", { lineHeight: "1.2", letterSpacing: "-0.01em" }],
        h2: ["clamp(22px,2.5vw,30px)", { lineHeight: "1.3" }],
        lead: ["17px", { lineHeight: "1.75" }],
        body: ["15px", { lineHeight: "1.7" }],
      },
      spacing: {
        section: "88px",
      },
    },
  },
  plugins: [],
};

export default config;
