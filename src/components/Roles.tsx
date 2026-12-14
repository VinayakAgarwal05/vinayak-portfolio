"use client";

import { motion } from "framer-motion";
import { roles } from "@/data/portfolio";
import { roleIcons } from "./icons";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";

export default function Roles() {
  return (
    <section id="roles" className="relative px-6 py-24 md:px-20 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#00f5d4]">
            What I Focus On
          </p>
          <h2 className="max-w-2xl font-display text-3xl text-bone md:text-5xl">
            Mathematics, algorithms, and{" "}
            <span className="text-gradient-brass">expressive interfaces.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((role, i) => {
            const Icon = roleIcons[role.icon];
            return (
              <Reveal key={role.key} delay={i * 0.08}>
                <SpotlightCard accent={role.glow} className="h-full p-7">
                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                    transition={{ duration: 0.45 }}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06]"
                  >
                    <Icon size={22} className={role.accent} />
                  </motion.div>
                  <h3 className="mt-6 font-display text-xl font-medium text-bone">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone-dim/85">
                    {role.blurb}
                  </p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
