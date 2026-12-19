"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="w-full h-full flex flex-col items-center justify-center px-8 bg-paper text-center">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8"
      >
        On en parle…
      </motion.h2>
      <motion.a
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        href={`mailto:${portfolio.email}`}
        className="inline-block text-xl md:text-2xl font-medium underline underline-offset-8 hover:text-accent transition-colors"
      >
        {portfolio.email}
      </motion.a>
    </section>
  );
}
