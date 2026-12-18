"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-luxe-ivoire relative"
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "120px" }}
        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
        className="gold-line mb-10"
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="text-luxe-or text-xs md:text-sm uppercase tracking-noble font-light mb-8"
      >
        {portfolio.title}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif text-6xl md:text-8xl lg:text-9xl font-light leading-tight"
      >
        {portfolio.name.split(" ")[0]}
        <br />
        <span className="italic font-medium text-luxe-bordeaux">
          {portfolio.name.split(" ").slice(1).join(" ")}
        </span>
      </motion.h1>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "120px" }}
        transition={{ duration: 1.2, delay: 1.2, ease: "easeOut" }}
        className="gold-line my-10"
      />

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 1.4 }}
        className="font-serif italic text-xl md:text-2xl text-luxe-noir/80 max-w-xl"
      >
        {portfolio.tagline}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.8 }}
        className="flex gap-8 mt-14"
      >
        <a
          href="#projects"
          className="text-xs uppercase tracking-noble text-luxe-noir border-b border-luxe-or pb-1 hover:text-luxe-or transition-colors duration-500"
        >
          Projets
        </a>
        <a
          href="#contact"
          className="text-xs uppercase tracking-noble text-luxe-noir border-b border-luxe-or pb-1 hover:text-luxe-or transition-colors duration-500"
        >
          Contact
        </a>
      </motion.div>
    </section>
  );
}
