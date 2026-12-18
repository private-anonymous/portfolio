import type { Metadata } from "next";
import "./globals.css";
import { portfolio } from "@/content/portfolio";

export const metadata: Metadata = {
  title: `${portfolio.name} — ${portfolio.title}`,
  description: portfolio.tagline
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="font-sans bg-white text-apple-dark">{children}</body>
    </html>
  );
}
