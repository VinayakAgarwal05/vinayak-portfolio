"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/portfolio";
import Reveal from "./Reveal";

const typeConfig: Record<string, { label: string; dot: string; badge: string }> = {
  education: {
    label: "Education",
    dot: "border-[#00f5d4] shadow-[0_0_12px_#00f5d4]",
    badge: "border-[#00f5d4]/35 text-[#00f5d4] bg-[#00f5d4]/10",
  },
  project: {
    label: "Build",
    dot: "border-[#ff2e93] shadow-[0_0_12px_#ff2e93]",
    badge: "border-[#ff2e93]/35 text-[#ff66b2] bg-[#ff2e93]/10",
  },
  milestone: {
    label: "Ongoing",
    dot: "border-[#ffb703] shadow-[0_0_12px_#ffb703]",
    badge: "border-[#ffb703]/35 text-[#ffb703] bg-[#ffb703]/10",
  },
};

export default function Timeline() {
  return (
    <section id="timeline" className="relative px-6 py-24 md:px-20 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#c084fc]">
            Journey
          </p>
          <h2 className="max-w-2xl font-display text-3xl text-bone md:text-5xl">
            How the path{" "}
            <span className="text-gradient-brass">unfolds.</span>
          </h2>
        </Reveal>

        <div className="relative mt-14 border-l border-white/15 pl-8 md:pl-12">
          {timeline.map((entry, i) => {
            const cfg = typeConfig[entry.type] ?? typeConfig.milestone;
            return (
              <Reveal key={entry.title + entry.period} delay={i * 0.08}>
                <div className="relative pb-12 last:pb-0">
                  <motion.span
                    whileInView={{ scale: [0.6, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    className={`absolute -left-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 bg-void md:-left-[55px] ${cfg.dot}`}
                  />
                  <p className="text-xs font-medium tracking-wider text-muted">
                    {entry.period}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-bone md:text-2xl">
                    {entry.title}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
                    <p className="text-sm text-bone-dim">{entry.org}</p>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${cfg.badge}`}
                    >
                      {cfg.label}
                    </span>
                  </div>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-bone-dim/80">
                    {entry.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
