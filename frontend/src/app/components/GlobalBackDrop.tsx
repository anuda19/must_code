import React from "react";

export function GlobalBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050808]"
    >
      {/* Deep Mallard + Obsidian Radial Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 68% 45%, rgba(22, 64, 61, 0.42) 0%, rgba(10, 17, 16, 0.92) 55%, #050808 100%)",
        }}
      />

      {/* Subtle dot-matrix mesh */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(236, 231, 221, 0.35) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 80% 75% at 62% 50%, black 25%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 62% 50%, black 25%, transparent 85%)",
        }}
      />
    </div>
  );
}

export default GlobalBackdrop;