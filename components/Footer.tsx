import { portfolio } from "@/content/portfolio";

export default function Footer() {
  return (
    <footer className="py-10 px-6 bg-paper border-t border-line">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-mute">© {new Date().getFullYear()} {portfolio.name}</p>
        <div className="flex gap-6">
          {portfolio.socials.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="text-sm text-mute hover:text-ink transition-colors">
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
