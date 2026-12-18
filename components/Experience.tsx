"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 px-6 bg-gradient-to-b from-purple-50 to-pink-50">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-16"
        >
          Expériences
        </motion.h2>

        <div className="space-y-12">
          {portfolio.experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              className="flex flex-col md:flex-row md:gap-10 border-l-2 border-kawaii-pink pl-6"
            >
              <div className="md:w-48 shrink-0 mb-2 md:mb-0">
                <span className="text-sm text-kawaii-ink/50">{exp.period}</span>
              </div>
              <div>
                <h3 className="text-xl font-display font-semibold">{exp.role}</h3>
                <p className="text-kawaii-purple text-sm font-medium mb-2">{exp.company}</p>
                <p className="text-kawaii-ink/60 leading-relaxed">{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
