"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { portfolio } from "@/content/portfolio";

const pages = [
  { label: "Intro", href: "/slide/hero" },
  ...portfolio.projects.map((p, i) => ({ label: `Cas — ${p.title}`, href: `/slide/project-${i}` })),
  { label: "Super-pouvoir", href: "/slide/superpower" },
  { label: "À propos", href: "/slide/about" },
  { label: "Life", href: "/slide/life" },
  { label: "Contact", href: "/slide/contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-paper/85 backdrop-blur-md border-b border-line" : "bg-transparent"
        }`}
      >
        <nav className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="text-sm font-semibold tracking-tight">
            {portfolio.name}
          </Link>
          <button
            onClick={() => setOpen(true)}
            className="text-sm font-medium text-ink border border-ink/20 rounded-full px-4 py-1.5 hover:bg-ink hover:text-paper transition-colors"
          >
            Menu
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-paper flex flex-col"
          >
            <div className="max-w-5xl mx-auto w-full px-6 py-5 flex items-center justify-between">
              <span className="text-sm font-semibold">{portfolio.name}</span>
              <button
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-ink border border-ink/20 rounded-full px-4 py-1.5 hover:bg-ink hover:text-paper transition-colors"
              >
                Fermer
              </button>
            </div>
            <nav className="flex-1 flex items-center">
              <ul className="max-w-5xl mx-auto w-full px-6 space-y-2">
                {pages.map((page, i) => (
                  <motion.li
                    key={page.href}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <Link
                      href={page.href}
                      onClick={() => setOpen(false)}
                      className="block text-3xl md:text-5xl font-extrabold tracking-tighter text-ink/80 hover:text-accent transition-colors py-2 border-b border-line"
                    >
                      {page.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
