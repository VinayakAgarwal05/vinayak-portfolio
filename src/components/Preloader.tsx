"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { personal } from "@/data/portfolio";
import { PRELOAD_MS } from "@/lib/timing";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const next = Math.min(100, Math.round((elapsed / PRELOAD_MS) * 100));
      setPct(next);
      if (elapsed < PRELOAD_MS) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);

    const hide = setTimeout(() => setVisible(false), PRELOAD_MS);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hide);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-void"
        >
          {/* Ambient glow inside preloader */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full opacity-35 blur-[90px]"
            style={{
              background:
                "radial-gradient(circle, #00f5d4 0%, #8b5cf6 50%, #ff2e93 100%)",
            }}
          />

          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative mb-3 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-[11px] uppercase tracking-[0.22em] text-[#00f5d4]"
          >
            {personal.college} · MnC &apos;30
          </motion.span>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gradient-brass relative font-display text-3xl font-semibold md:text-5xl"
          >
            {personal.name}
          </motion.p>

          <div className="relative mt-8 h-[3px] w-52 overflow-hidden rounded-full bg-white/10 md:w-72">
            <motion.div
              className="bg-gradient-prism h-full rounded-full"
              style={{ width: `${pct}%` }}
            />
          </div>

          <p className="relative mt-4 font-sans text-xs tabular-nums tracking-widest text-muted">
            LOADING EXPERIENCE · {pct}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
