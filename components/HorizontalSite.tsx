"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Hero from "./Hero";
import ProjectSlide from "./ProjectSlide";
import Superpower from "./Superpower";
import About from "./About";
import Life from "./Life";
import Contact from "./Contact";
import { portfolio } from "@/content/portfolio";

const slides = [
  { id: "hero", label: "Intro" },
  ...portfolio.projects.map((p, i) => ({ id: `project-${i}`, label: p.title })),
  { id: "superpower", label: "Super-pouvoir" },
  { id: "about", label: "À propos" },
  { id: "life", label: "Life" },
  { id: "contact", label: "Contact" }
];

export default function HorizontalSite() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0vw", `-${(slides.length - 1) * 100}vw`]);

  return (
    <div ref={containerRef} style={{ height: `${slides.length * 100}vh` }} className="relative">
      <div className="sticky top-0 h-screen w-screen overflow-hidden bg-paper">
        <motion.div style={{ x }} className="flex h-full w-max">
          <div id="hero" className="w-screen h-full shrink-0"><Hero /></div>
          {portfolio.projects.map((p, i) => (
            <div key={i} id={`project-${i}`} className="w-screen h-full shrink-0"><ProjectSlide project={p} index={i} /></div>
          ))}
          <div id="superpower" className="w-screen h-full shrink-0"><Superpower /></div>
          <div id="about" className="w-screen h-full shrink-0"><About /></div>
          <div id="life" className="w-screen h-full shrink-0"><Life /></div>
          <div id="contact" className="w-screen h-full shrink-0"><Contact /></div>
        </motion.div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-50">
          {slides.map((s, i) => (
            <SlideDot key={s.id} index={i} progress={scrollYProgress} label={s.label} total={slides.length} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SlideDot({ index, progress, label, total }: { index: number; progress: any; label: string; total: number }) {
  const start = index / total;
  const end = (index + 1) / total;
  const scale = useTransform(progress, [start, (start + end) / 2, end], [1, 1.6, 1]);
  const opacity = useTransform(progress, [start - 0.02, start, end, end + 0.02], [0.3, 1, 1, 0.3]);
  return (
    <motion.span
      style={{ scale, opacity }}
      title={label}
      className="w-2 h-2 rounded-full bg-ink"
    />
  );
}
