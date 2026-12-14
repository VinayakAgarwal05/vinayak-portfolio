"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

export default function SpotlightCard({
  children,
  className = "",
  accent = "rgba(0, 245, 212, 0.22)",
  hoverLift = true,
}: {
  children: ReactNode;
  className?: string;
  accent?: string;
  hoverLift?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      whileHover={hoverLift ? { y: -4 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className={`card-texture relative overflow-hidden rounded-2xl border border-hairline bg-ink transition-colors duration-300 hover:border-white/25 ${className}`}
    >
      {/* Mouse-tracking chromatic spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${accent}, transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
