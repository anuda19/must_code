import React, { useEffect, useState } from "react";

const SPOKEN_LINES = [
  "INITIALIZING MOCK INTERVIEW PROTOCOL.",
  "EVALUATING SYSTEM DESIGN & TRADE-OFF.",
//   "SPEAK YOUR ARCHITECTURE OUT LOUD.",
];

const AnimatedChatBox = () => {
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);

  // Animated typing synced with the AI interviewer vocalizer
  useEffect(() => {
    const currentLine = SPOKEN_LINES[lineIndex];

    if (charCount < currentLine.length) {
      const timer = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, 34);
      return () => window.clearTimeout(timer);
    }

    const nextTimer = window.setTimeout(() => {
      setLineIndex((prev) => (prev + 1) % SPOKEN_LINES.length);
      setCharCount(0);
    }, 2200);

    return () => window.clearTimeout(nextTimer);
  }, [charCount, lineIndex]);

  const typedText = SPOKEN_LINES[lineIndex].slice(0, charCount);
  const isSpeaking = charCount < SPOKEN_LINES[lineIndex].length;
  const completedLines = SPOKEN_LINES.slice(0, lineIndex);
  return (
    <div className="hero-reveal-3 relative z-30 mt-6 flex items-center lg:col-span-2 lg:mt-0 lg:justify-end">
      <div className="relative w-full max-w-[300px] rounded-xl border border-white/15 bg-[#0C1413]/90 p-3 shadow-[0_18px_45px_rgba(0,0,0,0.75)] backdrop-blur-md lg:-mr-12 lg:w-[275px] xl:-mr-16 xl:w-[295px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-8 top-[30%] hidden items-center lg:flex"
        >
          <span className="h-px w-6 bg-gradient-to-r from-[#FF6A14]/70 to-[#FF6A14]/30" />
          <span className="size-1.5 rounded-full bg-[#FF6A14]" />
        </div>

        <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF6A14]">
          <span className="flex items-center gap-1.5">
            <span
              className={`inline-block size-1.5 rounded-full bg-[#FF6A14] ${
                isSpeaking ? "animate-ping" : "opacity-75"
              }`}
            />
            <span>AI VOICE LOG</span>
          </span>
          <span className="text-[#ECE7DD]/50">0{lineIndex + 1}</span>
        </div>

        <div className="flex max-h-[164px] flex-col gap-1.5 overflow-y-auto pr-0.5 font-mono text-[11px] leading-snug">
          {completedLines.map((pastLine, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-white/10 bg-[#13201E]/75 px-2.5 py-1.5 text-[#ECE7DD]/65"
            >
              &ldquo;{pastLine}&rdquo;
            </div>
          ))}

          <div className="rounded-lg border border-[#FF6A14]/35 bg-[#162624]/95 px-2.5 py-2 font-semibold text-[#ECE7DD]">
            &ldquo;{typedText}&rdquo;
            <span className="ml-0.5 inline-block h-3 w-[2px] animate-pulse bg-[#FF6A14] align-middle" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedChatBox;
