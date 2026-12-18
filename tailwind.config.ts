import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "sans-serif"]
      },
      colors: {
        luxe: {
          noir: "#141414",
          charbon: "#1C1C1C",
          or: "#C9A227",
          champagne: "#F5EFE6",
          ivoire: "#FBF9F4",
          bordeaux: "#6B1F2A",
          gris: "#8A8A8A"
        }
      },
      letterSpacing: {
        noble: "0.35em"
      }
    }
  },
  plugins: []
};
export default config;
