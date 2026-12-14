"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 md:px-20 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb703]">
            Toolkit
          </p>
          <h2 className="max-w-2xl font-display text-3xl text-bone md:text-5xl">
            Languages, engines &amp;{" "}
            <span className="text-gradient-brass">motion stack.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.08}>
              <SpotlightCard
                accent="rgba(0, 245, 212, 0.16)"
                className="h-full p-6"
              >
                <h3
                  className={`mb-5 border-b pb-3 text-xs font-semibold uppercase tracking-wider ${group.accent}`}
                >
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item, idx) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, scale: 0.92 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.03 * idx, duration: 0.35 }}
                      whileHover={{ y: -2, scale: 1.03 }}
                      className={`cursor-default rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-bone-dim transition-colors ${group.pillHover}`}
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
