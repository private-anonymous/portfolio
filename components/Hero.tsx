"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-apple-gray to-white relative overflow-hidden"
    >
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-apple-blue font-medium text-lg mb-4 tracking-wide"
      >
        {portfolio.title}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight max-w-5xl"
      >
        {portfolio.name}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="text-xl md:text-2xl text-apple-dark/60 mt-6 max-w-2xl leading-relaxed"
      >
        {portfolio.tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="flex gap-4 mt-10"
      >
        <a
          href="#projects"
          className="bg-apple-blue text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          Voir mes projets
        </a>
        <a
          href="#contact"
          className="border border-apple-dark/20 text-apple-dark px-6 py-3 rounded-full text-sm font-medium hover:bg-apple-dark hover:text-white transition-colors"
        >
          Me contacter
        </a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-6 h-10 border-2 border-apple-dark/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-apple-dark/40 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
