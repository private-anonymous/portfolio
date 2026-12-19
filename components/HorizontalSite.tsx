"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, type MotionValue } from "framer-motion";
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

function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia(query);
    setMatches(mq.matches);
    const fn = (e: MediaQueryListEvent) => setMatches(e.matches);
    mq.addEventListener("change", fn);
    return () => mq.removeEventListener("change", fn);
  }, [query]);
  return matches;
}

export default function HorizontalSite() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });

  const x = useSpring(useTransform(scrollYProgress, (v) => -v * (N - 1) * 100), {
    stiffness: 55,
    damping: 22,
    mass: 1.2
  });

  return (
    <div ref={containerRef} style={{ height: `${N * 240}vh` }} className="relative bg-[#E8E6E1]">
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        <motion.div style={{ x: useTransform(x, (v) => `${v}vw`) }} className="flex h-full w-max">
          <Slide index={0} progress={scrollYProgress}><Hero /></Slide>
          {portfolio.projects.map((p, i) => (
            <Slide key={i} index={i + 1} progress={scrollYProgress}><ProjectSlide project={p} index={i} /></Slide>
          ))}
          <Slide index={N - 4} progress={scrollYProgress}><Superpower /></Slide>
          <Slide index={N - 3} progress={scrollYProgress}><About /></Slide>
          <Slide index={N - 2} progress={scrollYProgress}><Life /></Slide>
          <Slide index={N - 1} progress={scrollYProgress}><Contact /></Slide>
        </motion.div>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2.5 z-50">
          {slideIds.map((id, i) => (
            <Dot key={id} index={i} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </div>
  );
}

function Slide({ index, progress, children }: { index: number; progress: MotionValue<number>; children: React.ReactNode }) {
  const dist = useTransform(progress, (v: number) => Math.abs(v * (N - 1) - index));
  const scale = useTransform(dist, [0, 1, 2], [1, 0.95, 0.92]);
  const opacity = useTransform(dist, [0, 1, 2.5], [1, 0.55, 0.3]);
  const mobile = useMediaQuery("(max-width: 767px)");

  return (
    <motion.div style={mobile ? {} : { scale, opacity }} className="w-screen h-full shrink-0 flex items-center justify-center px-4 md:px-10">
      <div className="w-full max-w-5xl h-[68vh] rounded-3xl bg-paper border border-ink/10 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.35)] overflow-hidden">
        <div className="w-full h-full overflow-y-auto">{children}</div>
      </div>
    </motion.div>
  );
}

function Dot({ index, progress }: { index: number; progress: MotionValue<number> }) {
  const dist = useTransform(progress, (v: number) => Math.abs(v * (N - 1) - index));
  const scale = useTransform(dist, [0, 1, 2], [1.9, 1, 1]);
  const opacity = useTransform(dist, [0, 1, 2], [1, 0.35, 0.35]);
  return <motion.span style={{ scale, opacity }} className="w-2 h-2 rounded-full bg-accent" />;
}
