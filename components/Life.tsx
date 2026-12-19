"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";
import LoremFiller from "./LoremFiller";

export default function Life() {
  return (
    <section className="w-full h-full flex items-center px-5 md:px-24 bg-paper border-l border-line overflow-hidden">
      <div className="max-w-6xl w-full h-full flex flex-col justify-start md:justify-center pt-24 pb-6 md:py-10">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-5xl font-extrabold tracking-tighter mb-10"
        >
          {portfolio.life.heading.split("about me")[0]}
          <span className="text-mute">{portfolio.life.heading.split("about me")[1] || "sur moi"}</span>
        </motion.h2>
        <motion.ul
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="space-y-4"
        >
          {portfolio.life.facts.map((fact) => (
            <li key={fact} className="text-lg text-ink/80 border-b border-line pb-4">{fact}</li>
          ))}
        </motion.ul>
        <div className="mt-10 flex-1"><LoremFiller /></div>
      </div>
    </section>
  );
}
