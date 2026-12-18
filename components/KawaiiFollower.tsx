"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useSpring, useTransform, useScroll } from "framer-motion";

const faces = ["😜", "🤪", "😎", "🥳", "😻", "🤩"];

export default function KawaiiFollower() {
  const { scrollYProgress } = useScroll();
  const [face, setFace] = useState(faces[0]);
  const [flipped, setFlipped] = useState(false);
  const lastY = useRef(0);

  const smoothY = useSpring(scrollYProgress, { stiffness: 50, damping: 15 });
  const top = useTransform(smoothY, [0, 1], ["10%", "80%"]);
  const scale = useTransform(smoothY, [0, 0.5, 1], [0.9, 1.25, 0.9]);
  const rotate = useTransform(smoothY, [0, 1], [-10, 10]);

  useEffect(() => {
    let frame = 0;
    const unsub = scrollYProgress.on("change", (v) => {
      const delta = v - lastY.current;
      lastY.current = v;
      setFlipped(delta < -0.0005);
      frame++;
      if (frame % 15 === 0) {
        setFace(faces[Math.floor(v * (faces.length - 1))]);
      }
    });
    return () => unsub();
  }, [scrollYProgress]);

  return (
    <motion.div
      style={{ top, scale, rotate }}
      className="fixed right-3 md:right-10 z-40 pointer-events-none select-none"
    >
      <motion.div
        animate={{ y: [0, -10, 0], rotate: flipped ? 10 : -10 }}
        transition={{ y: { duration: 2, repeat: Infinity, ease: "easeInOut" }, rotate: { type: "spring", stiffness: 150 } }}
        className="relative w-16 h-16 md:w-20 md:h-20 rounded-full bg-pop-pink border-4 border-pop-ink shadow-hard flex items-center justify-center"
      >
        <span className="text-3xl md:text-4xl">{face}</span>
      </motion.div>
      <svg className="absolute -top-3 -left-3 w-6 h-6 text-pop-yellow animate-spin-slow" viewBox="0 0 24 24" fill="currentColor" stroke="#0F0F0F" strokeWidth="1.5">
        <path d="M12 0l2.4 7.6L22 10l-7.6 2.4L12 20l-2.4-7.6L2 10l7.6-2.4z" />
      </svg>
      <div className="absolute -bottom-2 -right-2 w-4 h-4 rounded-full bg-pop-blue border-2 border-pop-ink" />
    </motion.div>
  );
}
