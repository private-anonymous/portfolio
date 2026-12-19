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
  "hero",
  ...portfolio.projects.map((_, i) => `project-${i}`),
  "superpower",
  "about",
  "life",
  "contact"
];

const N = slides.length;

export default function HorizontalSite() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const snapped = useTransform(scrollYProgress, (v) => Math.round(v * (N - 1)));
  const x = useSpring(useTransform(snapped, (i) => -i * 100), { stiffness: 220, damping: 30 });

  return (
    <div ref={containerRef} style={{ height: `${N * 100}vh` }} className="relative bg-[#E8E6E1]">
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        <motion.div style={{ x: useTransform(x, (v) => `${v}vw`) }} className="flex h-full w-max">
          <Slide index={0} active={snapped}><Hero /></Slide>
          {portfolio.projects.map((p, i) => (
            <Slide key={i} index={i + 1} active={snapped}><ProjectSlide project={p} index={i} /></Slide>
          ))}
          <Slide index={N - 4} active={snapped}><Superpower /></Slide>
          <Slide index={N - 3} active={snapped}><About /></Slide>
          <Slide index={N - 2} active={snapped}><Life /></Slide>
          <Slide index={N - 1} active={snapped}><Contact /></Slide>
        </motion.div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2.5 z-50">
          {slides.map((id, i) => (
            <Dot key={id} index={i} active={snapped} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Slide({ index, active, children }: { index: number; active: MotionValue<number>; children: React.ReactNode }) {
  const dist = useTransform(active, (a) => Math.abs(a - index));
  const scale = useTransform(dist, [0, 1, 2], [1, 0.94, 0.9]);
  const opacity = useTransform(dist, [0, 1, 2.5], [1, 0.5, 0.25]);

  return (
    <motion.div style={{ scale, opacity }} className="w-screen h-full shrink-0 flex items-center justify-center px-4 md:px-10">
      <div className="w-full max-w-[1400px] h-[84vh] rounded-3xl bg-paper border border-ink/10 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.35)] overflow-hidden relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-ink/15 to-transparent z-10" />
        <div className="w-full h-full overflow-y-auto">{children}</div>
      </div>
    </motion.div>
  );
}

function Dot({ index, active }: { index: number; active: MotionValue<number> }) {
  const isActive = useTransform(active, (a) => (Math.round(a) === index ? 1 : 0));
  const scale = useTransform(isActive, [0, 1], [1, 1.9]);
  const bg = useTransform(isActive, [0, 1], ["rgba(10,10,10,0.25)", "#4F46E5"]);
  return <motion.span style={{ scale, backgroundColor: bg }} className="w-2 h-2 rounded-full" />;
}
