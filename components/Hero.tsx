"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative overflow-hidden bg-pop-yellow"
    >
      <div className="absolute top-10 left-10 w-24 h-24 bg-pop-pink border-4 border-pop-ink animate-float-slow" />
      <div className="absolute top-1/4 right-16 w-16 h-16 rounded-full bg-pop-blue border-4 border-pop-ink animate-float-slow" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-24 left-1/4 w-20 h-20 bg-pop-green border-4 border-pop-ink rotate-12 animate-float-slow" style={{ animationDelay: "2s" }} />
      <svg className="absolute bottom-16 right-1/4 w-16 h-16 text-pop-purple animate-spin-slow" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0l2.4 7.6L22 10l-7.6 2.4L12 20l-2.4-7.6L2 10l7.6-2.4z" />
      </svg>

      <motion.p
        initial={{ opacity: 0, rotate: -6, scale: 0.8 }}
        animate={{ opacity: 1, rotate: -3, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2, type: "spring" }}
        className="font-display bg-pop-pink text-pop-cream border-4 border-pop-ink shadow-hard px-5 py-2 text-sm md:text-base font-bold uppercase tracking-widest mb-8"
      >
        {portfolio.title}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 60, rotate: 2 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="font-display text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-none max-w-5xl"
      >
        <span className="text-pop-purple" style={{ textShadow: "5px 5px 0 #0F0F0F" }}>
          {portfolio.name.split(" ")[0]}
        </span>
        <br />
        <span className="text-pop-pink" style={{ textShadow: "5px 5px 0 #0F0F0F" }}>
          {portfolio.name.split(" ").slice(1).join(" ")}
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.7 }}
        className="font-display text-base md:text-xl text-pop-ink mt-8 max-w-2xl bg-pop-cream border-4 border-pop-ink shadow-hard px-6 py-4 -rotate-1"
      >
        {portfolio.tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="flex flex-wrap justify-center gap-5 mt-12"
      >
        <a
          href="#projects"
          className="font-display bg-pop-purple text-pop-cream border-4 border-pop-ink shadow-hard px-7 py-3 text-sm font-bold uppercase hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
        >
          Mes projets 🚀
        </a>
        <a
          href="#contact"
          className="font-display bg-pop-cream text-pop-ink border-4 border-pop-ink shadow-hard px-7 py-3 text-sm font-bold uppercase hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
        >
          Contact
        </a>
      </motion.div>
    </section>
  );
}
