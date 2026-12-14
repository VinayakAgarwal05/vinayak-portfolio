export default function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#04020c]"
    >
      {/* Mathematical Coordinate Grid + Dot Texture */}
      <div className="grid-texture absolute inset-0 opacity-80" />

      {/* Top Left Electric Cyan Glow */}
      <div
        className="aurora-blob aurora-blob--a -left-[16%] -top-[16%] h-[82vh] w-[82vh] opacity-75"
        style={{ background: "radial-gradient(circle, #00d2ff 0%, #06b6d4 35%, transparent 72%)" }}
      />

      {/* Top Right Hyper Violet Glow */}
      <div
        className="aurora-blob aurora-blob--b -right-[14%] -top-[10%] h-[82vh] w-[82vh] opacity-75"
        style={{ background: "radial-gradient(circle, #8b5cf6 0%, #6d28d9 38%, transparent 72%)" }}
      />

      {/* Bottom Center Neon Magenta / Pink Glow */}
      <div
        className="aurora-blob aurora-blob--c -bottom-[18%] left-[22%] h-[78vh] w-[78vh] opacity-65"
        style={{ background: "radial-gradient(circle, #ff2e93 0%, #db2777 35%, transparent 72%)" }}
      />

      {/* Lower Right Solar Amber + Coral Accent */}
      <div
        className="aurora-blob aurora-blob--a bottom-[8%] right-[8%] h-[52vh] w-[52vh] opacity-45"
        style={{
          background: "radial-gradient(circle, #ffb703 0%, #f97316 32%, transparent 68%)",
          animationDelay: "-7s",
        }}
      />

      {/* Mid Left Emerald-Cyan Pulse */}
      <div
        className="aurora-blob aurora-blob--b left-[6%] top-[44%] h-[48vh] w-[48vh] opacity-40"
        style={{
          background: "radial-gradient(circle, #00f5d4 0%, transparent 68%)",
          animationDelay: "-11s",
        }}
      />
    </div>
  );
}
