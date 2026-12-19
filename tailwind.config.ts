import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "-apple-system", "sans-serif"]
      },
      colors: {
        ink: "#0A0A0A",
        paper: "#FAFAF8",
        mute: "#6B7280",
        accent: "#4F46E5",
        line: "#E5E5E0"
      }
    }
  },
  plugins: []
};
export default config;
