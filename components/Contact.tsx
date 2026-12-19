"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Contact() {
  return (
    <section className="w-full h-full flex items-center justify-center px-5 md:px-24 bg-paper overflow-hidden text-center">
      <div className="w-full max-w-6xl">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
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
      </div>
    </section>
  );
}
