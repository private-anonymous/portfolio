"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { portfolio } from "@/content/portfolio";
import CountUp from "./CountUp";

function parseKpi(kpi: string) {
  const match = kpi.match(/^([+\-\d.]+)(.*)$/);
  if (!match) return { prefix: "", value: 0, suffix: kpi };
  return { prefix: match[1].startsWith("+") || match[1].startsWith("-") ? match[1][0] : "", value: parseFloat(match[1].replace(/^[+\-]/, "")), suffix: match[1].replace(/^[+\-]/, "").replace(/^[\d.]+/, "") + match[2] };
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-paper border-t border-line">
      <div className="max-w-5xl mx-auto">
        {portfolio.projects.map((project, i) => (
          <ProjectRow key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectRow({ project, index }: { project: typeof portfolio.projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yKpi = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0.3]);

  const kpi = parseKpi(project.kpi);

  return (
    <article
      ref={ref}
      className="py-16 md:py-24 border-b border-line last:border-0 grid md:grid-cols-2 gap-10 items-center overflow-hidden"
    >
      <div>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-sm text-mute mb-3"
        >
          {project.type}
        </motion.p>

        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-6"
          >
            {project.title}
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-lg text-ink/80 mb-2 font-medium"
        >
          <CountUp value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix.startsWith("%") || kpi.suffix === "" ? kpi.suffix : ""} />
          <span className="text-mute font-normal"> {project.kpiLabel}</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-mute leading-relaxed max-w-md mb-8"
        >
          {project.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex gap-5"
        >
          <a href="#contact" className="text-sm font-medium underline underline-offset-4 hover:text-accent transition-colors">
            Comment j'ai fait
          </a>
          <a href="#contact" className="text-sm font-medium text-mute underline underline-offset-4 hover:text-ink transition-colors">
            Mon CV
          </a>
        </motion.div>
      </div>

      <motion.div style={{ y: yKpi, opacity }} className="md:text-right select-none">
        <span className="text-8xl md:text-9xl font-extrabold tracking-tighter text-ink/90">
          <CountUp value={kpi.value} prefix={kpi.prefix} suffix={kpi.suffix} />
        </span>
      </motion.div>
    </article>
  );
}
