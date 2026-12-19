"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-paper border-t border-line">
      <div className="max-w-5xl mx-auto">
        {portfolio.projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.05 * i }}
            className="py-16 md:py-20 border-b border-line last:border-0 grid md:grid-cols-2 gap-8 items-center"
          >
            <div>
              <p className="text-sm text-mute mb-2">{project.type}</p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-6">{project.title}</h2>
              <p className="text-lg md:text-xl font-semibold mb-4">
                {project.kpi} <span className="text-mute font-normal">{project.kpiLabel}</span>
              </p>
              <p className="text-mute leading-relaxed max-w-md mb-6">{project.description}</p>
              <div className="flex gap-4">
                <a href="#contact" className="text-sm font-medium underline underline-offset-4 hover:text-accent transition-colors">
                  Comment j'ai fait
                </a>
                <a href="#contact" className="text-sm font-medium text-mute underline underline-offset-4 hover:text-ink transition-colors">
                  Mon CV
                </a>
              </div>
            </div>
            <div className="md:text-right">
              <span className="text-8xl md:text-9xl font-extrabold tracking-tighter text-ink">
                {project.kpi}
              </span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
