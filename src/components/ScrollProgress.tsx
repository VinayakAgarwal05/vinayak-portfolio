"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="bg-gradient-prism fixed left-0 top-0 z-[80] h-[3px] w-full origin-left shadow-[0_0_12px_rgba(0,245,212,0.5)]"
    />
  );
}
