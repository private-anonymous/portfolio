import Link from "next/link";
import { notFound } from "next/navigation";
import Hero from "@/components/Hero";
import ProjectSlide from "@/components/ProjectSlide";
import Superpower from "@/components/Superpower";
import About from "@/components/About";
import Life from "@/components/Life";
import Contact from "@/components/Contact";
import { portfolio } from "@/content/portfolio";

const ids = [
  "hero",
  ...portfolio.projects.map((_, i) => `project-${i}`),
  "superpower",
  "about",
  "life",
  "contact"
];

export function generateStaticParams() {
  return ids.map((id) => ({ id }));
}

export default function SlidePage({ params }: { params: { id: string } }) {
  if (!ids.includes(params.id)) notFound();

  let content;
  if (params.id === "hero") content = <Hero />;
  else if (params.id.startsWith("project-")) {
    const i = parseInt(params.id.split("-")[1]);
    content = <ProjectSlide project={portfolio.projects[i]} index={i} standalone />;
  }
  else if (params.id === "superpower") content = <Superpower />;
  else if (params.id === "about") content = <About />;
  else if (params.id === "life") content = <Life />;
  else content = <Contact />;

  return (
    <main className="min-h-screen bg-paper flex flex-col">
      <div className="px-5 pt-5 md:px-24 md:pt-8">
        <Link href="/" className="text-sm font-medium text-mute hover:text-ink underline underline-offset-4">
          ← Retour au défilement
        </Link>
      </div>
      <div className="flex-1 min-h-[calc(100vh-80px)]">{content}</div>
    </main>
  );
}
