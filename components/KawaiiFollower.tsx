"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform, useScroll } from "framer-motion";

const faces = ["😊", "😄", "🤩", "😌", "🥰", "😎"];

export default function KawaiiFollower() {
  const { scrollYProgress } = useScroll();
  const [face, setFace] = useState(faces[0]);
  const [flipped, setFlipped] = useState(false);
  const lastY = useRef(0);

  const smoothY = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const top = useTransform(smoothY, [0, 1], ["12%", "82%"]);

  useEffect(() => {
    let frame = 0;
    const unsub = scrollYProgress.on("change", (v) => {
      const delta = v - lastY.current;
      lastY.current = v;
      setFlipped(delta < -0.0005);
      frame++;
      if (frame % 18 === 0) {
        setFace(faces[Math.floor(v * (faces.length - 1))]);
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <motion.div
      style={{ top }}
      className="fixed right-4 md:right-8 z-40 pointer-events-none select-none"
      animate={{ rotate: flipped ? 8 : -8 }}
      transition={{ type: "spring", stiffness: 200, damping: 12 }}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-kawaii-purple to-kawaii-pink shadow-lg shadow-kawaii-pink/40 flex items-center justify-center"
      >
        <span className="text-2xl md:text-3xl">{face}</span>
        <motion.div
          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-kawaii-yellow"
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>
    </motion.div>
  );
}
