"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, type MotionValue } from "framer-motion";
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

const N = slides.length;

export default function HorizontalSite() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const snapped = useTransform(scrollYProgress, (v) => Math.round(v * (N - 1)));
  const xRaw = useTransform(snapped, (i) => `-${i * 100}vw`);
  const x = useSpring(xRaw, { stiffness: 260, damping: 32, mass: 0.9 });

  return (
    <div ref={containerRef} style={{ height: `${N * 130}vh` }} className="relative bg-[#E8E6E1]">
      <div className="sticky top-0 h-screen w-screen overflow-hidden flex items-center">
        <motion.div style={{ x }} className="flex h-full w-max items-center gap-6 md:gap-10 pl-6 md:pl-16 pr-[100vw]">
          <div className="w-screen h-full shrink-0 flex items-center"><SlideBox active={snapped} index={0}><Hero /></SlideBox></div>
          {portfolio.projects.map((p, i) => (
            <div key={i} className="w-screen h-full shrink-0 flex items-center">
              <SlideBox active={snapped} index={i + 1}><ProjectSlide project={p} index={i} /></SlideBox>
            </div>
          ))}
          <div className="w-screen h-full shrink-0 flex items-center"><SlideBox active={snapped} index={N - 4}><Superpower /></SlideBox></div>
          <div className="w-screen h-full shrink-0 flex items-center"><SlideBox active={snapped} index={N - 3}><About /></SlideBox></div>
          <div className="w-screen h-full shrink-0 flex items-center"><SlideBox active={snapped} index={N - 2}><Life /></SlideBox></div>
          <div className="w-screen h-full shrink-0 flex items-center"><SlideBox active={snapped} index={N - 1}><Contact /></SlideBox></div>
        </motion.div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5 z-50">
          {slides.map((s, i) => (
            <SlideDot key={s.id} index={i} progress={scrollYProgress} label={s.label} total={N} />
          ))}
        </div>
      </div>
    </div>
  );
}

function SlideBox({ active, index, children }: { active: MotionValue<number>; index: number; children: React.ReactNode }) {
  const N = slides.length;
  const center = useTransform(active, (a) => Math.abs(a - index));
  const scale = useTransform(center, [0, 1, 2], [1, 0.93, 0.88]);
  const opacity = useTransform(center, [0, 1, 2.5], [1, 0.55, 0.3]);

  return (
    <motion.div
      style={{ scale, opacity }}
      className="w-[92vw] md:w-[88vw] h-[82vh] shrink-0 rounded-3xl bg-paper border border-ink/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.25)] overflow-hidden relative"
    >
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-ink/20 to-transparent" />
      <div className="w-full h-full overflow-y-auto">{children}</div>
    </motion.div>
  );
}

function SlideDot({ index, progress, label, total }: { index: number; progress: MotionValue<number>; label: string; total: number }) {
  const start = index / total;
  const end = (index + 1) / total;
  const scale = useTransform(progress, [start, (start + end) / 2, end], [1, 1.8, 1]);
  const bg = useTransform(progress, [start - 0.01, start, end, end + 0.01], ["#0A0A0A33", "#4F46E5", "#4F46E5", "#0A0A0A33"]);
  return (
    <motion.span style={{ scale, backgroundColor: bg }} title={label} className="w-2 h-2 rounded-full" />
  );
}
