"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-36 px-6 bg-luxe-ivoire rounded-t-[3rem] shadow-xl">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-5xl font-bold tracking-tight mb-8"
        >
          {portfolio.about.heading}
        </motion.h2>
        {portfolio.about.paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
            className="text-lg md:text-xl text-luxe-noir/80 leading-relaxed mb-6"
          >
            {p}
          </motion.p>
        ))}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-luxe-noir/80 text-sm mt-8"
        >
          📍 {portfolio.location}
        </motion.p>
      </div>
    </section>
  );
}
