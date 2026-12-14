"use client";

import { motion } from "framer-motion";
import { Calendar, Utensils, BookOpen, Calculator, Sparkles } from "lucide-react";
import type { Project } from "@/data/portfolio";

export default function ProjectVisuals({ id }: { id: Project["id"] }) {
  if (id === "mitra") {
    const modules = [
      { label: "Timetable", icon: Calendar, color: "text-[#00f5d4] bg-[#00f5d4]/15 border-[#00f5d4]/30" },
      { label: "Mess Menu", icon: Utensils, color: "text-[#ffb703] bg-[#ffb703]/15 border-[#ffb703]/30" },
      { label: "PYQs & Notes", icon: BookOpen, color: "text-[#c084fc] bg-[#8b5cf6]/15 border-[#8b5cf6]/30" },
      { label: "CGPA Calc", icon: Calculator, color: "text-[#ff66b2] bg-[#ff2e93]/15 border-[#ff2e93]/30" },
    ];
    return (
      <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#00f5d4]/25 bg-[#070b1e]/90 p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#00f5d4]">
            <Sparkles size={12} />
            IIITBH MITRA HUB
          </span>
          <span className="rounded-full bg-[#00f5d4]/15 px-2 py-0.5 text-[10px] text-[#00f5d4]">
            MnC · CSE · ECE
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {modules.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.div
                key={m.label}
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: idx * 0.35 }}
                className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-[11px] font-medium ${m.color}`}
              >
                <Icon size={13} />
                <span>{m.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  if (id === "chess") {
    // 4x4 animated chess preview with Knight hop & legal target pulses
    const squares = Array.from({ length: 16 }, (_, i) => i);
    const knightFrames = [
      { x: 0, y: 0 },
      { x: 1, y: 2 },
      { x: 3, y: 1 },
      { x: 1, y: 0 },
      { x: 0, y: 2 },
      { x: 2, y: 3 },
      { x: 0, y: 0 },
    ];

    return (
      <div className="relative flex h-44 w-full items-center justify-between gap-4 overflow-hidden rounded-xl border border-[#8b5cf6]/30 bg-[#0b071e]/90 p-4">
        <div className="relative grid aspect-square h-36 grid-cols-4 overflow-hidden rounded-lg border border-white/15">
          {squares.map((idx) => {
            const row = Math.floor(idx / 4);
            const col = idx % 4;
            const dark = (row + col) % 2 === 1;
            const isTarget = (row === 1 && col === 2) || (row === 2 && col === 1);
            return (
              <div
                key={idx}
                className={`relative flex items-center justify-center ${
                  dark ? "bg-[#312166]" : "bg-[#1a1338]"
                }`}
              >
                {isTarget && (
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#00f5d4]/75 shadow-[0_0_8px_#00f5d4]" />
                )}
              </div>
            );
          })}

          <motion.div
            animate={{
              x: knightFrames.map((f) => `${f.x * 100}%`),
              y: knightFrames.map((f) => `${f.y * 100}%`),
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute left-0 top-0 flex h-1/4 w-1/4 items-center justify-center text-xl text-[#00f5d4] drop-shadow-[0_0_10px_rgba(0,245,212,0.85)]"
          >
            ♘
          </motion.div>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2 text-right">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#c084fc]">
              Alpha-Beta AI
            </p>
            <p className="mt-1 font-display text-sm text-bone">Depth 4 Search</p>
          </div>
          <div className="space-y-1 text-[11px] font-mono text-bone-dim/80">
            <p className="text-[#00f5d4]">1. Nf3 d5</p>
            <p>2. c4 e6</p>
            <p className="text-[#ff66b2]">eval: +0.42</p>
          </div>
        </div>
      </div>
    );
  }

  if (id === "ludo") {
    return (
      <div className="relative flex h-44 w-full items-center justify-between gap-4 overflow-hidden rounded-xl border border-[#ff2e93]/30 bg-[#14071c]/90 p-4">
        {/* Stylized 4-home Ludo board */}
        <div className="grid aspect-square h-36 grid-cols-2 gap-1.5 rounded-lg border border-white/15 bg-white/5 p-1.5">
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="flex items-center justify-center rounded bg-[#00f5d4]/25 border border-[#00f5d4]/60"
          >
            <span className="h-3.5 w-3.5 rounded-full bg-[#00f5d4] shadow-[0_0_10px_#00f5d4]" />
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 0.6 }}
            className="flex items-center justify-center rounded bg-[#8b5cf6]/25 border border-[#8b5cf6]/60"
          >
            <span className="h-3.5 w-3.5 rounded-full bg-[#a855f7] shadow-[0_0_10px_#a855f7]" />
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 1.2 }}
            className="flex items-center justify-center rounded bg-[#ffb703]/25 border border-[#ffb703]/60"
          >
            <span className="h-3.5 w-3.5 rounded-full bg-[#ffb703] shadow-[0_0_10px_#ffb703]" />
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: 1.8 }}
            className="flex items-center justify-center rounded bg-[#ff2e93]/25 border border-[#ff2e93]/60"
          >
            <span className="h-3.5 w-3.5 rounded-full bg-[#ff2e93] shadow-[0_0_10px_#ff2e93]" />
          </motion.div>
        </div>

        {/* Animated rolling die */}
        <div className="flex flex-1 flex-col items-end justify-between gap-2">
          <motion.div
            animate={{ rotate: [0, 90, 180, 270, 360], scale: [1, 1.12, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#ff2e93]/60 bg-[#ff2e93]/20 text-2xl font-bold text-[#ffb703] shadow-[0_0_20px_rgba(255,46,147,0.35)]"
          >
            ⚅
          </motion.div>
          <div className="text-right">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#ff66b2]">
              Turn State Machine
            </p>
            <p className="mt-1 text-xs text-bone-dim">
              Roll 6 · Bonus · Safe Stars
            </p>
          </div>
        </div>
      </div>
    );
  }

  // MnC Math & Algorithm Sandbox
  const bars = [38, 65, 48, 88, 55, 95, 72];
  return (
    <div className="relative flex h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[#ffb703]/30 bg-[#140e06]/90 p-4">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#ffb703]">
          Dijkstra · Sorting · Matrices
        </span>
        <span className="font-mono text-[10px] text-[#00f5d4]">O(V log V)</span>
      </div>
      <div className="flex h-24 items-end gap-2">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            animate={{ height: [`${h}%`, `${Math.max(25, (h + 25) % 100)}%`, `${h}%`] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.18, ease: "easeInOut" }}
            className="flex-1 rounded-t-md bg-gradient-to-t from-[#ffb703] via-[#ff2e93] to-[#00f5d4]"
          />
        ))}
      </div>
    </div>
  );
}
