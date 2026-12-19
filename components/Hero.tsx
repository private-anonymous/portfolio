"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";
import Slide from "./Slide";

export default function Hero() {
  return (
    <Slide>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-mute text-base md:text-lg mb-8"
      >
        {portfolio.headline}
      </motion.p>
      <motion.h1
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="text-4xl md:text-9xl font-extrabold tracking-tighter leading-[0.95]"
      >
        {portfolio.name}
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="text-lg md:text-2xl text-mute mt-6 font-medium"
      >
        {portfolio.role}
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.5 }}
        className="flex gap-4 mt-10"
      >
        <a href="#projects" className="text-sm font-medium underline underline-offset-4 hover:text-accent transition-colors">
          Voir les cas
        </a>
        <a href="#contact" className="text-sm font-medium text-mute underline underline-offset-4 hover:text-ink transition-colors">
          Mon CV
        </a>
      </motion.div>
    </Slide>
  );
}
