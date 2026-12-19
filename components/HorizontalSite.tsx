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
    <div ref={containerRef} style={{ height: `${N * 100}vh` }} className="relative bg-paper">
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        <motion.div style={{ x }} className="flex h-full w-max">
          <div className="w-screen h-full shrink-0"><Hero /></div>
          {portfolio.projects.map((p, i) => (
            <div key={i} className="w-screen h-full shrink-0"><ProjectSlide project={p} index={i} /></div>
          ))}
          <div className="w-screen h-full shrink-0"><Superpower /></div>
          <div className="w-screen h-full shrink-0"><About /></div>
          <div className="w-screen h-full shrink-0"><Life /></div>
          <div className="w-screen h-full shrink-0"><Contact /></div>
        </motion.div>
      </div>
    </div>
  );
}
