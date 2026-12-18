import { portfolio } from "@/content/portfolio";

export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-apple-dark text-white/60">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">© {new Date().getFullYear()} {portfolio.name}. Tous droits réservés.</p>
        <p className="text-sm">Conçu avec soin à {portfolio.location}.</p>
      </div>
    </footer>
  );
}
