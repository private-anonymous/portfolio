"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function About() {
  return (
    <section id="about" className="w-full h-full flex items-center justify-center px-5 md:px-24 bg-paper overflow-hidden">
      <div className="max-w-3xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-6xl font-extrabold tracking-tighter mb-10"
        >
          {portfolio.about.heading}
        </motion.h2>
        {portfolio.about.paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
            className="text-base md:text-lg text-ink/70 leading-relaxed mb-4"
          >
            {p}
          </motion.p>
        ))}
      </div>
    </section>
  );
}
