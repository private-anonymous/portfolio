"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import CountUp from "./CountUp";
import LoremFiller from "./LoremFiller";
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

export default function ProjectSlide({ project, index }: { project: typeof portfolio.projects[0]; index: number }) {
  const kpi = parseKpi(project.kpi);
  return (
    <section className="w-full h-full flex items-center justify-center px-5 md:px-24 bg-paper overflow-hidden">
      <div className="max-w-6xl mx-auto w-full w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-sm text-mute mb-3"
          >
            Cas {String(index + 1).padStart(2, "0")} — {project.type}
          </motion.p>
          <div className="overflow-hidden">
            <motion.h2
              initial={{ x: "-100%" }}
              whileInView={{ x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-3xl md:text-6xl font-extrabold tracking-tighter mb-8"
            >
              {project.title}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-ink/80 mb-3 font-medium"
          >
            <CountUp value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} />
            <span className="text-mute font-normal"> {project.kpiLabel}</span>
          </motion.p>
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-mute leading-relaxed max-w-md mb-8"
          >
            {project.description}
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex gap-5"
          >
            <a href="#contact" className="text-sm font-medium underline underline-offset-4 hover:text-accent transition-colors">
              Comment j'ai fait
            </a>
            <Link href={`/slide/project-${index}`} className="text-xs text-mute underline underline-offset-4 hover:text-accent">Page dédiée ↗</Link>
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 60 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="hidden md:flex justify-end"
        >
          <span className="text-5xl md:text-7xl lg:text-8xl whitespace-nowrap font-extrabold tracking-tighter text-ink/90 leading-none">
            <CountUp value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} />
          </span>
        </motion.div>
        </div>
        <div className="mt-10"><LoremFiller /></div>
      </div>
    </section>
  );
}
