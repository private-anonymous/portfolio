import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "sans-serif"]
      },
      colors: {
        kawaii: {
          purple: "#8B5CF6",
          pink: "#EC4899",
          orange: "#F97316",
          yellow: "#FACC15",
          mint: "#34D399",
          sky: "#38BDF8",
          cream: "#FFF7ED",
          ink: "#2D1B4E"
        }
      }
    }
  },
  plugins: []
};
export default config;
