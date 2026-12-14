"use client";

import { motion } from "framer-motion";
import { highlightStats, personal } from "@/data/portfolio";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 md:px-20 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff66b2]">
              About Me
            </p>
            <h2 className="mt-3 font-display text-3xl text-bone md:text-4xl">
              Code meets{" "}
              <span className="text-gradient-brass">calculus & craft.</span>
            </h2>
          </Reveal>

          <div>
            <Reveal delay={0.1}>
              <p className="max-w-3xl text-base leading-relaxed text-bone-dim md:text-lg">
                {personal.longBio}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {highlightStats.map((stat, i) => (
                <Reveal key={stat.label} delay={0.12 + i * 0.06}>
                  <SpotlightCard
                    accent="rgba(139, 92, 246, 0.2)"
                    className="h-full p-5"
                  >
                    <p className="text-[11px] font-medium uppercase tracking-widest text-muted">
                      {stat.label}
                    </p>
                    <motion.p
                      initial={{ opacity: 0.85 }}
                      whileHover={{ scale: 1.03 }}
                      className={`mt-2 bg-gradient-to-r ${stat.color} bg-clip-text font-display text-xl font-semibold text-transparent`}
                    >
                      {stat.value}
                    </motion.p>
                    <p className="mt-1.5 text-xs text-bone-dim/80">{stat.sub}</p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
