"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";
import LoremFiller from "./LoremFiller";

export default function Superpower() {
  const s = portfolio.superpower;
  return (
    <section id="superpower" className="w-full h-full flex items-center px-5 md:px-24 bg-paper overflow-hidden">
      <div className="max-w-6xl w-full h-full flex flex-col justify-start md:justify-center pt-24 pb-6 md:py-10">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-mute text-base mb-8"
        >
          {s.heading}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-6xl font-extrabold tracking-tighter leading-tight max-w-3xl"
        >
          {s.kpi}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-lg text-mute mt-6 max-w-xl leading-relaxed"
        >
          {s.description}
        </motion.p>
        <motion.ul
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap gap-x-8 gap-y-3 mt-10 text-mute"
        >
          {s.tools.map((tool) => (
            <li key={tool} className="text-sm">• {tool}</li>
          ))}
        </motion.ul>
        <div className="mt-10 flex-1"><LoremFiller /></div>
      </div>
    </section>
  );
}
