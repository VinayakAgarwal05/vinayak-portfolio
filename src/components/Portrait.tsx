"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Sparkles, Crown, Dices } from "lucide-react";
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
    setTilt({ x: py * -12, y: px * 12 });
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
      className="relative mx-auto w-full max-w-[330px]"
      style={{ perspective: 1100 }}
    >
      {/* Floating outer badges */}
      <motion.a
        href="https://mitra-iiitbh.onrender.com"
        target="_blank"
        rel="noopener noreferrer"
        animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="glass absolute -left-4 top-8 z-20 flex items-center gap-2 rounded-full border border-[#00f5d4]/45 px-3.5 py-1.5 text-xs font-medium text-bone shadow-lg transition-colors hover:border-[#00f5d4]"
      >
        <Sparkles size={13} className="text-[#00f5d4]" />
        IIITBH Mitra
      </motion.a>

      <motion.div
        animate={{ y: [0, 10, 0], rotate: [0, -3, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="glass absolute -right-4 top-20 z-20 flex items-center gap-2 rounded-full border border-[#8b5cf6]/45 px-3.5 py-1.5 text-xs font-medium text-bone shadow-lg"
      >
        <Crown size={13} className="text-[#c084fc]" />
        C11 Chess AI
      </motion.div>

      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
        className="glass absolute -bottom-3 right-6 z-20 flex items-center gap-2 rounded-full border border-[#ff2e93]/45 px-3.5 py-1.5 text-xs font-medium text-bone shadow-lg"
      >
        <Dices size={13} className="text-[#ff66b2]" />
        C11 Ludo
      </motion.div>

      <motion.div
        animate={{ y: [0, -12, 0] }}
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
            className="animate-spin-slow absolute -inset-3 rounded-[32px] opacity-85 blur-lg"
            style={{
              background:
                "conic-gradient(from 0deg, #00f5d4, #8b5cf6, #ff2e93, #ffb703, #00f5d4)",
            }}
          />

          <motion.div
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: "spring", stiffness: 150, damping: 14 }}
            className="relative h-full w-full overflow-hidden rounded-3xl border border-white/25 bg-[#0b071c] shadow-[0_25px_70px_rgba(0,0,0,0.65)]"
          >
            {personal.photo && imgOk ? (
              <>
                <Image
                  src={personal.photo}
                  alt={`${personal.name} — ${personal.college} ${personal.branch}`}
                  fill
                  sizes="(max-width: 768px) 300px, 330px"
                  priority
                  className="scale-[1.08] object-cover object-[50%_42%] transition-transform duration-500 group-hover:scale-[1.12]"
                  onError={() => setImgOk(false)}
                />
                {/* Subtle gradient scrim for legibility of bottom caption */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#04020c]/85 via-transparent to-[#04020c]/15" />
                <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                  <span className="inline-block rounded-full border border-[#00f5d4]/40 bg-[#04020c]/70 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#00f5d4] backdrop-blur-md">
                    IIIT Bhagalpur · MnC &apos;30
                  </span>
                  <p className="mt-1.5 font-display text-lg font-semibold text-bone">
                    {personal.name}
                  </p>
                </div>
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink-light to-void">
                <span className="text-gradient-brass font-display text-5xl font-bold">
                  {personal.initials}
                </span>
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
