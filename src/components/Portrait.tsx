"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, Crown, Dices, Cpu } from "lucide-react";
import { personal } from "@/data/portfolio";
import { PRELOAD_MS } from "@/lib/timing";

export default function Portrait() {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [imgOk, setImgOk] = useState(true);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -14, y: px * 14 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: 1,
        delay: PRELOAD_MS / 1000 + 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mx-auto w-full max-w-[340px]"
      style={{ perspective: 1100 }}
    >
      {/* Floating outer badges */}
      <motion.div
        animate={{ y: [0, -8, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="glass absolute -left-4 top-8 z-20 flex items-center gap-2 rounded-full border border-[#00f5d4]/40 px-3.5 py-1.5 text-xs font-medium text-bone shadow-lg"
      >
        <Sparkles size={13} className="text-[#00f5d4]" />
        IIITBH Mitra
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, -4, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="glass absolute -right-4 top-20 z-20 flex items-center gap-2 rounded-full border border-[#8b5cf6]/45 px-3.5 py-1.5 text-xs font-medium text-bone shadow-lg"
      >
        <Crown size={13} className="text-[#c084fc]" />
        Chess AI
      </motion.div>

      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
        className="glass absolute -bottom-3 right-6 z-20 flex items-center gap-2 rounded-full border border-[#ff2e93]/45 px-3.5 py-1.5 text-xs font-medium text-bone shadow-lg"
      >
        <Dices size={13} className="text-[#ff66b2]" />
        Ludo Engine
      </motion.div>

      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          ref={ref}
          onPointerMove={onMove}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
          className="group relative aspect-[4/5] w-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Rotating chromatic conic halo */}
          <div
            className="animate-spin-slow absolute -inset-3 rounded-[32px] opacity-80 blur-lg"
            style={{
              background:
                "conic-gradient(from 0deg, #00f5d4, #8b5cf6, #ff2e93, #ffb703, #00f5d4)",
            }}
          />

          <motion.div
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: "spring", stiffness: 150, damping: 14 }}
            className="card-texture relative h-full w-full overflow-hidden rounded-3xl border border-white/20 bg-[#0b071c] shadow-[0_25px_70px_rgba(0,0,0,0.65)]"
          >
            {personal.photo && imgOk ? (
              <Image
                src={personal.photo}
                alt={personal.name}
                fill
                sizes="340px"
                priority
                className="object-cover transition-all duration-500 group-hover:scale-105"
                onError={() => setImgOk(false)}
              />
            ) : (
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-6">
                {/* Inner vibrant mesh */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-65"
                  style={{
                    background:
                      "radial-gradient(circle at 20% 20%, rgba(0, 245, 212, 0.25), transparent 55%), radial-gradient(circle at 80% 30%, rgba(139, 92, 246, 0.3), transparent 55%), radial-gradient(circle at 50% 85%, rgba(255, 46, 147, 0.28), transparent 55%)",
                  }}
                />

                {/* Animated orbital geometry */}
                <div className="animate-spin-slow pointer-events-none absolute h-60 w-60 rounded-full border border-dashed border-[#00f5d4]/30" />
                <div className="animate-spin-reverse pointer-events-none absolute h-44 w-44 rounded-full border border-[#ff2e93]/30" />

                {/* Top pill */}
                <div className="relative z-10 mb-5 flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium tracking-wider text-[#00f5d4]">
                  <Cpu size={12} />
                  B.TECH · MnC &apos;30
                </div>

                {/* Glowing Monogram */}
                <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-2xl border border-white/20 bg-white/[0.06] shadow-[0_0_40px_rgba(139,92,246,0.35)] backdrop-blur-md">
                  <span className="text-gradient-brass font-display text-5xl font-bold tracking-tight">
                    {personal.initials}
                  </span>
                </div>

                {/* Identity footer inside card */}
                <div className="relative z-10 mt-6 text-center">
                  <p className="font-display text-xl font-medium text-bone">
                    {personal.name}
                  </p>
                  <p className="mt-1 text-xs tracking-wide text-bone-dim">
                    {personal.college}
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#00f5d4]" />
                    <span className="h-2 w-2 rounded-full bg-[#8b5cf6]" />
                    <span className="h-2 w-2 rounded-full bg-[#ff2e93]" />
                    <span className="h-2 w-2 rounded-full bg-[#ffb703]" />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
