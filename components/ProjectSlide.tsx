"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import CountUp from "./CountUp";
import Slide from "./Slide";
import { portfolio } from "@/content/portfolio";

function parseKpi(kpi: string) {
  const match = kpi.match(/^([+\-\d.]+)(.*)$/);
  if (!match) return { prefix: "", value: 0, suffix: kpi };
  const num = match[1];
  return {
    prefix: num.startsWith("+") || num.startsWith("-") ? num[0] : "",
    value: parseFloat(num.replace(/^[+\-]/, "")),
    suffix: num.replace(/^[+\-]/, "").replace(/^[\d.]+/, "") + match[2]
  };
}

export default function ProjectSlide({ project, index, standalone = false }: { project: typeof portfolio.projects[0]; index: number; standalone?: boolean }) {
  const kpi = parseKpi(project.kpi);
  return (
    <Slide>
      <p className="text-sm text-mute mb-3">
        Cas {String(index + 1).padStart(2, "0")} — {project.type}
      </p>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-6xl font-extrabold tracking-tighter mb-8"
      >
        {project.title}
      </motion.h2>
      <p className="text-lg md:text-xl text-ink/80 mb-3 font-medium">
        <CountUp value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} />
        <span className="text-mute font-normal"> {project.kpiLabel}</span>
      </p>
      <p className="text-base md:text-lg text-mute leading-relaxed max-w-md mb-8">
        {project.description}
      </p>
      <div className="flex gap-5">
        <a href="#contact" className="text-sm font-medium underline underline-offset-4 hover:text-accent transition-colors">
          Comment j&apos;ai fait
        </a>
        {!standalone && (
          <Link href={`/slide/project-${index}`} className="text-xs text-mute underline underline-offset-4 hover:text-accent">
            Page dédiée ↗
          </Link>
        )}
      </div>
      <div className="mt-8 text-5xl md:text-7xl font-extrabold tracking-tighter text-ink/90 whitespace-nowrap">
        <CountUp value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} />
      </div>
      {project.image && (
        <div className="mt-10 rounded-2xl overflow-hidden border border-line">
          <img src={project.image} alt={project.title} className="w-full max-h-[50vh] object-cover" />
        </div>
      )}
    </Slide>
  );
}
