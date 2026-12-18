"use client";

import { motion, useSpring, useTransform, useScroll } from "framer-motion";
import { portfolio } from "@/content/portfolio";

export default function KawaiiFollower() {
  const { scrollYProgress } = useScroll();
  const smoothY = useSpring(scrollYProgress, { stiffness: 40, damping: 18 });
  const top = useTransform(smoothY, [0, 1], ["15%", "80%"]);
  const opacity = useTransform(smoothY, [0, 0.05, 0.95, 1], [0.3, 1, 1, 0.3]);

  const initials = portfolio.name.split(" ").map((n) => n[0]).join("");

  return (
    <motion.div
      style={{ top, opacity }}
      className="fixed right-6 md:right-12 z-40 pointer-events-none select-none hidden md:block"
    >
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="w-11 h-11 rounded-full border border-luxe-or/60 bg-luxe-ivoire/80 backdrop-blur-sm flex items-center justify-center"
      >
        <span className="font-serif text-luxe-or text-sm italic">{initials}</span>
      </motion.div>
      <div className="w-px h-8 bg-luxe-or/40 mx-auto mt-1" />
    </motion.div>
  );
}
