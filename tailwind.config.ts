import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        academy: {
          dark: "#071016",
          navy: "#0E1A22",
          gold: "#D8A03A",
          light: "#F7F4EF",
          muted: "#A7B0B8",
          text: "#111827"
        }
      },
      boxShadow: {
        gold: "0 18px 45px rgba(216, 160, 58, 0.22)"
      }
    }
  },
  plugins: []
};

export default config;
