"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import Hero from "./Hero";
import ProjectSlide from "./ProjectSlide";
import Superpower from "./Superpower";
import About from "./About";
import Life from "./Life";
import Contact from "./Contact";
import { portfolio } from "@/content/portfolio";

const slideIds = [
  "hero",
  ...portfolio.projects.map((_, i) => `project-${i}`),
  "superpower",
  "about",
  "life",
  "contact"
];

const N = slideIds.length;

export default function HorizontalSite() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => `${-v * (N - 1) * 100}vw`);

  return (
    <div ref={containerRef} style={{ height: `${N * 115}vh` }} className="relative bg-paper">
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        <motion.div style={{ x }} className="flex h-full w-max">
          <div className="w-screen h-full shrink-0 overflow-hidden"><Hero /></div>
          {portfolio.projects.map((p, i) => (
            <div key={i} className="w-screen h-full shrink-0 overflow-hidden">
              <ProjectSlide project={p} index={i} />
            </div>
          ))}
          <div className="w-screen h-full shrink-0 overflow-hidden"><Superpower /></div>
          <div className="w-screen h-full shrink-0 overflow-hidden"><About /></div>
          <div className="w-screen h-full shrink-0 overflow-hidden"><Life /></div>
          <div className="w-screen h-full shrink-0 overflow-hidden"><Contact /></div>
        </motion.div>

        <div className="absolute left-1/2 -translate-x-1/2 flex gap-2.5 z-50" style={{ bottom: "calc(72px + env(safe-area-inset-bottom))" }}>
          {slideIds.map((id, i) => (
            <Dot key={id} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Dot({ index, progress }: { index: number; progress: any }) {
  const dist = useTransform(progress, (v: number) => Math.abs(v * (N - 1) - index));
  const scale = useTransform(dist, [0, 1, 2], [1.9, 1, 1]);
  const opacity = useTransform(dist, [0, 1, 2], [1, 0.35, 0.35]);
  return <motion.span style={{ scale, opacity }} className="w-2 h-2 rounded-full bg-accent" />;
}
