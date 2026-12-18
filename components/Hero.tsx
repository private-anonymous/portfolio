"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden"
    >
      <motion.div
        className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-kawaii-yellow/30 blur-3xl"
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/3 -right-20 w-80 h-80 rounded-full bg-kawaii-sky/30 blur-3xl"
        animate={{ scale: [1.2, 1, 1.2], y: [0, -30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-kawaii-pink/20 blur-3xl"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="font-display text-kawaii-pink font-semibold text-lg mb-4 tracking-wide uppercase"
      >
        {portfolio.title}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight max-w-5xl"
      >
        <span className="bg-gradient-to-r from-kawaii-purple via-kawaii-pink to-kawaii-orange bg-clip-text text-transparent">
          {portfolio.name}
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-xl md:text-2xl text-kawaii-ink/60 mt-6 max-w-2xl leading-relaxed"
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
          className="bg-gradient-to-r from-kawaii-purple to-kawaii-pink text-white px-6 py-3 rounded-full text-sm font-display font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-kawaii-pink/30"
        >
          Voir mes projets ✨
        </a>
        <a
          href="#contact"
          className="border-2 border-kawaii-purple/30 text-kawaii-ink px-6 py-3 rounded-full text-sm font-display font-semibold hover:bg-kawaii-purple hover:text-white hover:border-kawaii-purple transition-colors"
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
          className="w-6 h-10 border-2 border-kawaii-ink/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-kawaii-pink rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
