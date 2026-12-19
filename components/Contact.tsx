"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="w-full h-full flex flex-col items-center justify-center px-8 bg-paper text-center">
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-3xl md:text-6xl font-extrabold tracking-tighter mb-8"
      >
        On en parle…
      </motion.h2>
      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        href={`mailto:${portfolio.email}`}
        className="inline-block text-lg md:text-xl font-medium underline underline-offset-8 hover:text-accent transition-colors"
      >
        {portfolio.email}
      </motion.a>
    </section>
  );
}
