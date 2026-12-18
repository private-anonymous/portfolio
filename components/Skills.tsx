"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-16"
        >
          Compétences
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-10">
          {portfolio.skills.map((skill, i) => (
            <motion.div
              key={skill.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 * i }}
            >
              <h3 className="text-xl font-display font-semibold mb-4 text-kawaii-purple">
                {skill.category}
              </h3>
              <ul className="space-y-3">
                {skill.items.map((item) => (
                  <li
                    key={item}
                    className="text-kawaii-ink/70 text-lg border-b border-kawaii-ink/10 pb-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
