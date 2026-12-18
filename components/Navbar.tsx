"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "@/content/portfolio";

const links = [
  { label: "Accueil", href: "#hero" },
  { label: "À propos", href: "#about" },
  { label: "Projets", href: "#projects" },
  { label: "Compétences", href: "#skills" },
  { label: "Expériences", href: "#experience" },
  { label: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled ? "bg-luxe-ivoire/90 backdrop-blur-md border-b border-luxe-or/20" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <a href="#hero" className="font-serif text-2xl font-medium tracking-wide">
          {portfolio.name.split(" ").map((n) => n[0]).join(".")}.
        </a>
        <ul className="hidden md:flex items-center gap-10">
          {links.slice(1).map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[11px] uppercase tracking-noble text-luxe-noir/60 hover:text-luxe-or transition-colors duration-500"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="text-[11px] uppercase tracking-noble text-luxe-or border border-luxe-or/50 px-5 py-2 hover:bg-luxe-or hover:text-luxe-ivoire transition-all duration-500"
        >
          Contact
        </a>
      </nav>
    </motion.header>
  );
}
