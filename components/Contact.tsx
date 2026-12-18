"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-luxe-champagne">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-serif text-4xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Travaillons ensemble.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-xl text-luxe-noir/80 mb-10"
        >
          Un projet, une question, une envie de collaborer ? Écris-moi.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            href={`mailto:${portfolio.email}`}
            className="inline-block bg-gradient-to-r from-luxe-bordeaux to-luxe-or text-white text-lg px-8 py-4 rounded-full font-medium hover:opacity-90 transition-colors"
          >
            {portfolio.email}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center gap-6 mt-12"
        >
          {portfolio.socials.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-luxe-noir/80 hover:text-luxe-bordeaux text-sm transition-colors"
            >
              {social.name}
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
