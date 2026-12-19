"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";
import Slide from "./Slide";

export default function Superpower() {
  const s = portfolio.superpower;
  return (
    <Slide>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-mute text-base mb-8"
      >
        {s.heading}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-6xl font-extrabold tracking-tighter leading-tight"
      >
        {s.kpi}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="text-base md:text-lg text-mute mt-6 leading-relaxed"
      >
        {s.description}
      </motion.p>
      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="flex flex-wrap gap-x-8 gap-y-3 mt-10 text-mute text-sm"
      >
        {s.tools.map((tool) => (
          <li key={tool}>• {tool}</li>
        ))}
      </motion.ul>
    </Slide>
  );
}
