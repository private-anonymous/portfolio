"use client";

import { motion, useSpring, useTransform, useScroll } from "framer-motion";

export default function KawaiiFollower() {
  const { scrollYProgress } = useScroll();
  const smoothY = useSpring(scrollYProgress, { stiffness: 40, damping: 18 });
  const top = useTransform(smoothY, [0, 1], ["20%", "75%"]);
  const opacity = useTransform(smoothY, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

  return (
    <motion.div
      style={{ top, opacity }}
      className="fixed right-5 z-40 pointer-events-none hidden md:block"
    >
      <motion.div
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="w-2 h-2 rounded-full bg-accent"
      />
      <div className="w-px h-6 bg-accent/30 mx-auto" />
    </motion.div>
  );
}
