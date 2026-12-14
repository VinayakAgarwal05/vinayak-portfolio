"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText, Sparkles } from "lucide-react";
import { personal, profiles } from "@/data/portfolio";
import { PRELOAD_MS } from "@/lib/timing";
import Portrait from "./Portrait";
import ProfileIcon from "./ProfileIcon";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.1 },
  },
} satisfies Variants;

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
} satisfies Variants;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((i) => (i + 1) % personal.taglines.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setStart(true), PRELOAD_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-6 pb-16 pt-28 md:px-20 lg:px-24"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        <motion.div
          variants={container}
          initial="hidden"
          animate={start ? "show" : "hidden"}
          className="max-w-3xl"
        >
          {/* Live college & branch pill */}
          <motion.div variants={item} className="mb-6 inline-flex">
            <span className="glass inline-flex items-center gap-2.5 rounded-full border border-[#00f5d4]/30 px-4 py-1.5 text-xs font-medium tracking-wide text-bone">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00f5d4] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00f5d4]" />
              </span>
              {personal.location}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-gradient-brass font-display text-[12.5vw] font-semibold leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.2rem]"
          >
            {personal.name}
          </motion.h1>

          <motion.div variants={item} className="mt-5 flex h-12 items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-2.5 font-display text-xl italic leading-snug text-bone-dim md:text-3xl"
              >
                <Sparkles size={18} className="shrink-0 text-[#ffb703]" />
                {personal.taglines[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-bone-dim/90 md:text-lg"
          >
            {personal.summary}
          </motion.p>

          {/* Animated CTA buttons */}
          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="shimmer-hover bg-gradient-prism relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold text-[#04020c] shadow-[0_0_30px_rgba(0,245,212,0.35)]"
            >
              Explore My Projects
              <ArrowUpRight size={16} />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="glass rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-bone transition-colors hover:border-[#00f5d4]/60 hover:text-[#00f5d4]"
            >
              Get in Touch
            </motion.a>
            <motion.a
              href="/Vinayak_Agarwal_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="glass inline-flex items-center gap-2 rounded-full border border-[#ff2e93]/35 px-6 py-3.5 text-sm font-medium text-bone transition-colors hover:border-[#ff2e93] hover:text-[#ff66b2]"
            >
              <FileText size={15} className="text-[#ff66b2]" />
              Resume PDF
            </motion.a>
          </motion.div>

          {/* Featured build quick-tags */}
          <motion.div
            variants={item}
            className="mt-8 flex flex-wrap items-center gap-2.5 text-xs text-muted"
          >
            <span className="uppercase tracking-widest text-muted/80">Live &amp; Builds:</span>
            <a
              href="https://mitra-iiitbh.onrender.com"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#00f5d4]/40 bg-[#00f5d4]/12 px-3 py-1 font-medium text-[#00f5d4] transition-transform hover:-translate-y-0.5"
            >
              IIITBH Mitra ↗
            </a>
            <a
              href="#projects"
              className="rounded-full border border-[#8b5cf6]/35 bg-[#8b5cf6]/10 px-3 py-1 text-[#c084fc] transition-transform hover:-translate-y-0.5"
            >
              C11 Chess AI
            </a>
            <a
              href="#projects"
              className="rounded-full border border-[#ff2e93]/35 bg-[#ff2e93]/10 px-3 py-1 text-[#ff66b2] transition-transform hover:-translate-y-0.5"
            >
              C11 Ludo
            </a>
          </motion.div>

          {/* Coding & social profile pills */}
          <motion.div
            variants={item}
            className="mt-5 flex flex-wrap items-center gap-2"
          >
            {profiles.map((p) => (
              <a
                key={p.id}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-bone-dim transition-all hover:-translate-y-0.5 hover:text-bone ${p.borderHover}`}
              >
                <ProfileIcon id={p.id} size={13} className={p.accent} />
                <span>{p.label}</span>
              </a>
            ))}
          </motion.div>
        </motion.div>

        <div className="mt-4 lg:mt-0">
          <Portrait />
        </div>
      </div>

      <motion.a
        href="#roles"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-7 left-6 hidden items-center gap-2 text-xs tracking-wider text-muted transition-colors hover:text-[#00f5d4] md:left-24 md:flex"
      >
        <ArrowDown size={14} className="animate-bounce text-[#00f5d4]" />
        SCROLL TO EXPLORE
      </motion.a>
    </section>
  );
}
