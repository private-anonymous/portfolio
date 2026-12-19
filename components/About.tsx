"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";
import LoremFiller from "./LoremFiller";

export default function About() {
  return (
    <section id="about" className="w-full h-full flex items-center px-5 md:px-24 bg-paper overflow-hidden">
      <div className="max-w-3xl mx-auto h-full flex flex-col justify-start md:justify-center pt-24 pb-6 md:py-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-10"
        >
          {portfolio.about.heading}
        </motion.h2>
        {portfolio.about.paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 * (i + 1) }}
            className="text-lg md:text-xl text-ink/70 leading-relaxed mb-6"
          >
            {p}
          </motion.p>
        ))}
        <div className="mt-10 flex-1"><LoremFiller /></div>
      </div>
    </section>
  );
}
