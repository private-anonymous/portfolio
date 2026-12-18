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
        pop: {
          yellow: "#FFD600",
          pink: "#FF2E88",
          purple: "#7B2FFF",
          blue: "#00C2FF",
          green: "#00E676",
          orange: "#FF6D00",
          ink: "#0F0F0F",
          cream: "#FFF8E7"
        }
      },
      boxShadow: {
        hard: "6px 6px 0px 0px #0F0F0F",
        "hard-sm": "4px 4px 0px 0px #0F0F0F",
        "hard-pink": "6px 6px 0px 0px #FF2E88",
        "hard-purple": "6px 6px 0px 0px #7B2FFF"
      }
    }
  },
  plugins: []
};
export default config;
