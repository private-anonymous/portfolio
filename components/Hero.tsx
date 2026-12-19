"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Hero() {
  const { scrollYProgress } = useScroll();
  const yTitle = useTransform(scrollYProgress, [0, 0.5], [0, -80]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section id="hero" className="w-full h-full flex flex-col justify-start md:justify-center px-5 md:px-24 bg-paper overflow-hidden">
      <div className="max-w-6xl">
        <motion.div style={{ y: yTitle, opacity }}>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-mute text-base md:text-lg mb-8"
        >
          {portfolio.headline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-4xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter leading-[0.95]"
        >
          {portfolio.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-xl md:text-2xl text-mute mt-6 font-medium"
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
        </motion.div>
      </div>
    </section>
  );
}
