// "use client";

// import React, { useEffect, useState } from "react";
// import { ArrowUpRight } from "lucide-react";

// /**
//  * Animated speech lines that type out on page load and stay synced
//  * with the AI character's subtle vocalizer & visor pulse state.
//  */
// const SPOKEN_LINES = [
//   "INITIALIZING MOCK INTERVIEW PROTOCOL...",
//   "EVALUATING SYSTEM DESIGN & TRADE-OFFS.",
//   "SPEAK YOUR ARCHITECTURE OUT LOUD.",
// ];

// /**
//  * Corner HUD bracket decoration matching the tactical sci-fi framing.
//  */
// function CornerBracket({ className = "", color = "#FF6A14" }) {
//   return (
//     <svg
//       viewBox="0 0 28 28"
//       fill="none"
//       className={`pointer-events-none size-6 sm:size-7 ${className}`}
//       aria-hidden="true"
//     >
//       <path
//         d="M2 14V2H14"
//         stroke={color}
//         strokeWidth="1.75"
//         strokeLinecap="square"
//       />
//     </svg>
//   );
// }

// /**
//  * Large, box-free futuristic armored cyber-visor AI character standing directly
//  * in the open scene, with a warm kumquat/amber collar/scarf, dark reflective visor,
//  * subtle breathing motion, and mouth/vocalizer pulse synced to typing state.
//  */
// interface VocalizerProps {
//   isSpeaking: boolean;
// }

// function CyberVisorAICharacter({ isSpeaking }: VocalizerProps) {
//   return (
//     <div className="ai-float-breath relative mx-auto flex w-full max-w-[440px] items-end justify-center sm:max-w-[500px] lg:max-w-[540px]">
//       {/* Soft ambient rim light behind the character (no card/box) */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute bottom-[12%] left-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#FF6A14]/15 blur-[110px] sm:h-[380px] sm:w-[380px]"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute top-[18%] left-1/2 h-[220px] w-[260px] -translate-x-1/2 rounded-full bg-[#16403D]/45 blur-[95px]"
//       />

//       <svg
//         viewBox="0 0 520 620"
//         fill="none"
//         className="relative z-10 h-auto w-full select-none drop-shadow-[0_28px_55px_rgba(0,0,0,0.85)]"
//         role="img"
//         aria-label="Futuristic armored AI interviewer with reflective cyber visor and warm amber collar"
//       >
//         <defs>
//           {/* Metallic off-white / porcelain-titanium helmet shell */}
//           <linearGradient
//             id="helmetShell"
//             x1="150"
//             y1="45"
//             x2="375"
//             y2="255"
//             gradientUnits="userSpaceOnUse"
//           >
//             <stop offset="0%" stopColor="#F5F1E9" />
//             <stop offset="48%" stopColor="#C8C4BA" />
//             <stop offset="82%" stopColor="#6E7471" />
//             <stop offset="100%" stopColor="#2A3230" />
//           </linearGradient>

//           {/* Dark obsidian-mallard reflective visor */}
//           <linearGradient
//             id="cyberVisor"
//             x1="175"
//             y1="115"
//             x2="365"
//             y2="310"
//             gradientUnits="userSpaceOnUse"
//           >
//             <stop offset="0%" stopColor="#1B2827" />
//             <stop offset="45%" stopColor="#0A1110" />
//             <stop offset="100%" stopColor="#050808" />
//           </linearGradient>

//           {/* Warm kumquat / amber fabric scarf & collar */}
//           <linearGradient
//             id="amberScarf"
//             x1="145"
//             y1="295"
//             x2="395"
//             y2="435"
//             gradientUnits="userSpaceOnUse"
//           >
//             <stop offset="0%" stopColor="#FF8A3D" />
//             <stop offset="52%" stopColor="#FF6A14" />
//             <stop offset="100%" stopColor="#9E3704" />
//           </linearGradient>

//           {/* Dark tactical armor shoulder & chest */}
//           <linearGradient
//             id="tacticalArmor"
//             x1="90"
//             y1="380"
//             x2="430"
//             y2="620"
//             gradientUnits="userSpaceOnUse"
//           >
//             <stop offset="0%" stopColor="#202E2C" />
//             <stop offset="55%" stopColor="#101817" />
//             <stop offset="100%" stopColor="#060909" />
//           </linearGradient>

//           {/* Visor reflection streak */}
//           <linearGradient
//             id="visorReflection"
//             x1="190"
//             y1="120"
//             x2="280"
//             y2="275"
//             gradientUnits="userSpaceOnUse"
//           >
//             <stop offset="0%" stopColor="#ECE7DD" stopOpacity="0.32" />
//             <stop offset="50%" stopColor="#ECE7DD" stopOpacity="0.06" />
//             <stop offset="100%" stopColor="#ECE7DD" stopOpacity="0" />
//           </linearGradient>
//         </defs>

//         {/* ================= UPPER ARMORED HELMET ================= */}
//         <path
//           d="M168 158C168 92 214 54 276 54C338 54 382 94 385 162L394 222L356 205C335 150 288 122 222 128L168 158Z"
//           fill="url(#helmetShell)"
//         />
//         {/* Helmet crown ridge & subtle battle/wear marks */}
//         <path
//           d="M210 66C248 56 302 58 342 84"
//           stroke="#FFFFFF"
//           strokeOpacity="0.55"
//           strokeWidth="2"
//           strokeLinecap="round"
//         />
//         <path
//           d="M235 82L252 77M318 96L334 108M275 64L284 71"
//           stroke="#18332F"
//           strokeOpacity="0.38"
//           strokeWidth="2"
//           strokeLinecap="round"
//         />

//         {/* Side Ear / Comm Pod (Left side of character from viewer's right) */}
//         <g>
//           <ellipse
//             cx="374"
//             cy="206"
//             rx="28"
//             ry="38"
//             transform="rotate(-12 374 206)"
//             fill="#1D2726"
//             stroke="#9BA39F"
//             strokeWidth="2"
//           />
//           <ellipse
//             cx="376"
//             cy="206"
//             rx="16"
//             ry="24"
//             transform="rotate(-12 376 206)"
//             fill="#0B1110"
//             stroke="#FF6A14"
//             strokeOpacity="0.65"
//             strokeWidth="1.5"
//           />
//           {/* Subtle orange telemetry pip on helmet side */}
//           <rect x="342" y="152" width="5" height="9" rx="1" fill="#FF6A14" />
//         </g>

//         {/* ================= DARK CYBER VISOR & MOUTH VOCALIZER ================= */}
//         <path
//           d="M174 156L228 128C284 123 332 146 354 196L364 256C366 286 346 312 316 322L284 334L238 320L198 286C180 268 172 242 174 212V156Z"
//           fill="url(#cyberVisor)"
//           stroke="#394644"
//           strokeWidth="1.5"
//         />

//         {/* Subtle visor light reflection */}
//         <path
//           d="M192 160L235 138L266 282L204 268L192 160Z"
//           fill="url(#visorReflection)"
//         />

//         {/* Animated Visor Scan Line */}
//         <g className="ai-visor-scan">
//           <line
//             x1="196"
//             y1="205"
//             x2="346"
//             y2="195"
//             stroke="#FF6A14"
//             strokeOpacity="0.45"
//             strokeWidth="1.5"
//           />
//         </g>

//         {/* Jaw / Chin Armor Guard */}
//         <path
//           d="M214 294L246 322L282 334L324 316L334 282L306 298L276 308L244 298L214 294Z"
//           fill="#8E9490"
//           stroke="#2A3331"
//           strokeWidth="1.5"
//         />

//         {/* Mouth / Vocalizer Array (Pulses in sync with page-load typing text) */}
//         <g transform="translate(248, 276)">
//           <rect
//             x="-4"
//             y="-5"
//             width="56"
//             height="12"
//             rx="6"
//             fill="#070C0B"
//             stroke="#FF6A14"
//             strokeOpacity="0.45"
//             strokeWidth="1"
//           />
//           <g className={isSpeaking ? "ai-vocal-pulse" : "ai-vocal-idle"}>
//             <rect x="4" y="-1" width="5" height="4" rx="2" fill="#FF6A14" />
//             <rect x="12" y="-3" width="5" height="8" rx="2.5" fill="#FF8A3D" />
//             <rect x="20" y="-4" width="6" height="10" rx="3" fill="#FF6A14" />
//             <rect x="29" y="-3" width="5" height="8" rx="2.5" fill="#FF8A3D" />
//             <rect x="37" y="-1" width="5" height="4" rx="2" fill="#FF6A14" />
//           </g>
//         </g>

//         {/* ================= WARM KUMQUAT / AMBER SCARF & COLLAR ================= */}
//         <path
//           d="M156 294C186 286 218 308 248 326C282 342 322 332 356 308C384 290 408 306 412 338C416 372 396 414 362 432C312 456 226 452 174 422C146 406 136 368 142 332C145 314 148 300 156 294Z"
//           fill="url(#amberScarf)"
//         />
//         {/* Scarf fabric folds & creases */}
//         <path
//           d="M172 328C214 358 278 368 348 340M162 368C218 402 296 408 378 374M208 416C256 432 308 428 352 408"
//           stroke="#692202"
//           strokeOpacity="0.48"
//           strokeWidth="2.5"
//           strokeLinecap="round"
//         />
//         <path
//           d="M180 322C220 350 280 358 344 332"
//           stroke="#FFB37A"
//           strokeOpacity="0.45"
//           strokeWidth="1.5"
//           strokeLinecap="round"
//         />

//         {/* ================= TACTICAL ARMORED TORSO & SHOULDERS ================= */}
//         <path
//           d="M54 620C64 510 104 435 178 414C228 442 314 446 364 416C438 442 478 515 488 620H54Z"
//           fill="url(#tacticalArmor)"
//         />

//         {/* Left Shoulder Pauldron Armor Plate */}
//         <path
//           d="M72 485C84 440 124 414 176 414L198 468L142 528L82 520L72 485Z"
//           fill="#1B2624"
//           stroke="#5C6966"
//           strokeOpacity="0.55"
//           strokeWidth="1.5"
//         />

//         {/* Right Shoulder Pauldron Armor Plate */}
//         <path
//           d="M468 485C456 440 416 414 364 414L342 468L398 528L458 520L468 485Z"
//           fill="#1B2624"
//           stroke="#5C6966"
//           strokeOpacity="0.55"
//           strokeWidth="1.5"
//         />

//         {/* Subtle chest / collar harness lines */}
//         <path
//           d="M214 446L242 536M326 446L298 536"
//           stroke="#495754"
//           strokeOpacity="0.5"
//           strokeWidth="2"
//         />
//         <circle cx="270" cy="492" r="5" fill="#FF6A14" fillOpacity="0.85" />
//       </svg>
//     </div>
//   );
// }

// export default function Hero() {
//   const [lineIndex, setLineIndex] = useState(0);
//   const [charCount, setCharCount] = useState(0);
//   const [readiness, setReadiness] = useState(84);

//   // Animated typing on page load synced with the AI character's mouth/vocalizer pulse
//   useEffect(() => {
//     const currentLine = SPOKEN_LINES[lineIndex];

//     if (charCount < currentLine.length) {
//       const timer = window.setTimeout(() => {
//         setCharCount((prev) => prev + 1);
//       }, 34);
//       return () => window.clearTimeout(timer);
//     }

//     // Pause at end of line, then advance to next prompt line
//     const nextTimer = window.setTimeout(() => {
//       setLineIndex((prev) => (prev + 1) % SPOKEN_LINES.length);
//       setCharCount(0);
//     }, 2200);

//     return () => window.clearTimeout(nextTimer);
//   }, [charCount, lineIndex]);

//   // Subtle live readiness telemetry tick (non-cursor, ambient system indicator)
//   useEffect(() => {
//     const interval = window.setInterval(() => {
//       setReadiness((prev) => (prev >= 94 ? 84 : prev + 2));
//     }, 2800);
//     return () => window.clearInterval(interval);
//   }, []);

//   const typedText = SPOKEN_LINES[lineIndex].slice(0, charCount);
//   const isSpeaking = charCount < SPOKEN_LINES[lineIndex].length;

//   return (
//     <>
//       {/* <style>{HERO_STYLES}</style> */}

//       <section className="relative isolate min-h-[100svh] w-full overflow-hidden bg-[#070B0A] text-[#F5F1E9]">
//         {/* ================= ATMOSPHERIC DARK SCI-FI BACKDROP ================= */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
//         >
//           {/* Deep Mallard + Obsidian Radial Gradient */}
//           <div
//             className="absolute inset-0"
//             style={{
//               background:
//                 "radial-gradient(circle at 68% 45%, rgba(22, 64, 61, 0.42) 0%, rgba(10, 17, 16, 0.92) 55%, #050808 100%)",
//             }}
//           />

//           {/* Subtle dot-matrix mesh */}
//           <div
//             className="absolute inset-0 opacity-20"
//             style={{
//               backgroundImage:
//                 "radial-gradient(rgba(236, 231, 221, 0.35) 1px, transparent 1px)",
//               backgroundSize: "24px 24px",
//               maskImage:
//                 "radial-gradient(ellipse 80% 75% at 62% 50%, black 25%, transparent 85%)",
//               WebkitMaskImage:
//                 "radial-gradient(ellipse 80% 75% at 62% 50%, black 25%, transparent 85%)",
//             }}
//           />

//           {/* Warm Kumquat glow behind character & lower left */}
//           <div className="absolute right-[14%] top-[24%] h-[360px] w-[360px] rounded-full bg-[#FF6A14]/12 blur-[130px]" />
//           <div className="absolute -left-24 bottom-[-90px] h-[300px] w-[340px] rounded-full bg-[#FF6A14]/8 blur-[120px]" />
//         </div>

//         {/* ================= TOP-LEFT HUD READINESS / CHARGE METER ================= */}
//         <div className="hero-reveal-1 absolute left-4 top-5 z-20 w-[230px] rounded-lg border border-white/15 bg-[#0C1413]/85 p-3 backdrop-blur-md sm:left-8 sm:top-7 sm:w-[252px]">
//           <div className="flex items-center justify-between text-[11px] font-medium text-[#ECE7DD]/80">
//             <span>Interview Readiness</span>
//             <span className="font-mono text-[#FF6A14]">
//               {isSpeaking ? "LIVE AI" : "READY"}
//             </span>
//           </div>

//           <div className="mt-1.5 flex items-baseline gap-2">
//             <span className="font-mono text-xl font-bold tracking-tight text-white sm:text-2xl">
//               {readiness}%
//             </span>
//             <span className="text-[11px] text-[#B8C8BE]">
//               Adaptive engine active
//             </span>
//           </div>

//           {/* Segmented charge bar */}
//           <div
//             className="mt-2.5 grid grid-cols-16 gap-[2px]"
//             aria-hidden="true"
//           >
//             {Array.from({ length: 16 }).map((_, idx) => {
//               const filled = idx < Math.round((readiness / 100) * 16);
//               return (
//                 <span
//                   key={idx}
//                   className={`h-3 rounded-[1px] transition-colors duration-300 ${
//                     filled ? "bg-[#FF6A14]" : "bg-white/15"
//                   }`}
//                 />
//               );
//             })}
//           </div>
//         </div>

//         {/* ================= RIGHT HUD CALLOUT: 02 NEURAL VISOR XV ================= */}
//         <div className="hero-reveal-1 pointer-events-none absolute right-4 top-24 z-20 hidden items-center gap-2.5 sm:flex lg:right-10 lg:top-28">
//           {/* Leader line toward character helmet */}
//           <div className="flex items-center">
//             <span className="size-1.5 rounded-full bg-[#ECE7DD]" />
//             <span className="h-px w-10 bg-gradient-to-r from-[#ECE7DD]/70 to-[#ECE7DD]/20 lg:w-16" />
//           </div>

//           <div className="flex items-baseline gap-2.5">
//             <span className="font-mono text-2xl font-black tracking-tighter text-white lg:text-3xl">
//               02
//             </span>
//             <span className="text-xs font-semibold tracking-wide text-[#ECE7DD]/90 lg:text-sm">
//               Neural Visor XV
//             </span>
//           </div>
//         </div>

//         {/* ================= RIGHT EDGE VERTICAL SOCIAL / PROTOCOL RAIL ================= */}
//         <aside
//           aria-label="Quick links"
//           className="hero-reveal-2 absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 sm:flex lg:right-8"
//         >
//           <a
//             href="#tracks"
//             aria-label="Interview Tracks"
//             className="flex size-7 items-center justify-center rounded-[3px] border border-white/25 bg-[#0C1413]/80 font-mono text-[11px] font-bold text-[#ECE7DD] transition-colors hover:border-[#FF6A14] hover:text-[#FF6A14]"
//           >
//             in
//           </a>
//           <a
//             href="#labs"
//             aria-label="Technical Labs"
//             className="flex size-7 items-center justify-center rounded-[3px] border border-white/25 bg-[#0C1413]/80 font-mono text-[11px] font-bold text-[#ECE7DD] transition-colors hover:border-[#FF6A14] hover:text-[#FF6A14]"
//           >
//             AI
//           </a>
//           <a
//             href="#start"
//             aria-label="Start Session"
//             className="flex size-7 items-center justify-center rounded-[3px] border border-white/25 bg-[#0C1413]/80 font-mono text-[11px] font-bold text-[#ECE7DD] transition-colors hover:border-[#FF6A14] hover:text-[#FF6A14]"
//           >
//             X
//           </a>
//         </aside>

//         {/* ================= MAIN HERO LAYOUT ================= */}
//         <div className="mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-between px-5 pb-8 pt-28 sm:px-8 lg:grid lg:grid-cols-12 lg:items-center lg:px-14 lg:py-12">
//           {/* LEFT: BOLD STACKED DISPLAY TYPOGRAPHY + ANIMATED AI SPEECH LINE */}
//           <div className="relative z-20 lg:col-span-7">
//             <div className="hero-reveal-2 relative inline-block">
//               {/* Top-left subtle bracket */}
//               <CornerBracket className="-left-4 -top-4" color="#FF6A14" />

//               {/* Bold Stacked Display Headline */}
//               <h1 className="font-sans text-[clamp(2.55rem,6.4vw,5.4rem)] font-black uppercase leading-[0.94] tracking-[-0.035em] text-[#F5F1E9]">
//                 <span className="block">AI MOCK</span>
//                 <span className="block">INTERVIEW</span>
//                 <span className="block">SYSTEM OF</span>
//                 <span className="block text-[#F5F1E9]">
//                   THE FUTURE<span className="text-[#FF6A14]">.</span>
//                 </span>
//               </h1>

//               {/* Inline Pill CTA overlapping right edge of first/second line like reference */}
//               <a
//                 href="#start-interview"
//                 className="group mt-4 inline-flex items-center gap-2 rounded-[10px] border border-[#FF6A14]/70 bg-[#FF6A14]/20 px-3.5 py-1.5 font-mono text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F5F1E9] backdrop-blur-sm transition-all duration-200 hover:bg-[#FF6A14] hover:text-[#070B0A] sm:mt-0 sm:ml-3 sm:align-middle"
//               >
//                 <span>GET STARTED</span>
//                 <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//               </a>

//               {/* Bottom-right subtle bracket */}
//               <CornerBracket
//                 className="-bottom-4 -right-4 rotate-180"
//                 color="#ECE7DD"
//               />
//             </div>

//             {/* Animated Typing Typography Synced to AI Character Vocalizer */}
//             <div className="hero-reveal-3 mt-8 max-w-[540px]">
//               <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FF6A14]">
//                 <span
//                   className={`inline-block size-2 rounded-full bg-[#FF6A14] ${
//                     isSpeaking ? "animate-ping" : "opacity-70"
//                   }`}
//                 />
//                 <span>AI INTERVIEWER VOICE STREAM</span>
//               </div>

//               <p className="mt-2 min-h-[2.75rem] font-mono text-xs font-semibold leading-relaxed tracking-wide text-[#ECE7DD]/90 sm:text-sm">
//                 &ldquo;{typedText}&rdquo;
//                 <span className="ml-0.5 inline-block h-3.5 w-[2px] animate-pulse bg-[#FF6A14] align-middle" />
//               </p>
//             </div>
//           </div>

//           {/* RIGHT: LARGE BOX-FREE FUTURISTIC AI CHARACTER IN OPEN SCENE */}
//           <div className="hero-reveal-2 relative z-10 mt-8 flex items-end justify-center lg:col-span-5 lg:mt-0 lg:justify-end">
//             <CyberVisorAICharacter isSpeaking={isSpeaking} />
//           </div>
//         </div>

//         {/* ================= BOTTOM-LEFT & BOTTOM-RIGHT CORNER ACCENTS ================= */}
//         <div
//           aria-hidden="true"
//           className="pointer-events-none absolute bottom-4 left-4 z-20 size-4 border-b-2 border-l-2 border-[#ECE7DD]/50 sm:bottom-6 sm:left-8"
//         />

//         <div className="hero-reveal-3 pointer-events-none absolute bottom-4 right-4 z-20 hidden text-right font-mono text-[10px] leading-tight text-[#ECE7DD]/65 sm:block lg:bottom-6 lg:right-8">
//           <p>LAT : 0.23s</p>
//           <p>ROUND : 02 / 04</p>
//           <p>SCORE : {readiness} / 100</p>
//         </div>
//       </section>
//     </>
//   );
// }

"use client";

import React, { useEffect, useState } from "react";
import LinkTag from "./ui/LinkTag";
import { ROUTES } from "@/lib/routes";
import Link from "next/link";
import AICharacter from "./AICharacter";
import AnimatedChatBox from "./ui/AnimatedChatBox";

/**
 * Animated speech lines that type out on page load and stay synced
 * with the AI character's subtle vocalizer & visor pulse state.
 */
const SPOKEN_LINES = [
  "INITIALIZING MOCK INTERVIEW PROTOCOL...",
  "EVALUATING SYSTEM DESIGN & TRADE-OFFS.",
  "SPEAK YOUR ARCHITECTURE OUT LOUD.",
];

/**
 * Corner HUD bracket decoration matching the tactical sci-fi framing.
 */
function CornerBracket({ className = "", color = "#FF6A14" }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      className={`pointer-events-none size-6 sm:size-7 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M2 14V2H14"
        stroke={color}
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [readiness, setReadiness] = useState(84);

  // Animated typing on page load synced with the AI character's mouth/vocalizer pulse
  useEffect(() => {
    const currentLine = SPOKEN_LINES[lineIndex];

    if (charCount < currentLine.length) {
      const timer = window.setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, 34);
      return () => window.clearTimeout(timer);
    }

    // Pause at end of line, then advance to next prompt line
    const nextTimer = window.setTimeout(() => {
      setLineIndex((prev) => (prev + 1) % SPOKEN_LINES.length);
      setCharCount(0);
    }, 2200);

    return () => window.clearTimeout(nextTimer);
  }, [charCount, lineIndex]);

  // Subtle live readiness telemetry tick (non-cursor, ambient system indicator)
  useEffect(() => {
    const interval = window.setInterval(() => {
      setReadiness((prev) => (prev >= 94 ? 84 : prev + 2));
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  const isSpeaking = charCount < SPOKEN_LINES[lineIndex].length;

  return (
    <>
      {/* <style>{HERO_STYLES}</style> */}

      <section className="relative isolate min-h-[100svh] w-full overflow-hidden text-[#F5F1E9]">
        {/* <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 68% 45%, rgba(22, 64, 61, 0.42) 0%, rgba(10, 17, 16, 0.92) 55%, #050808 100%)",
            }}
          />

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

          <div className="absolute right-[14%] top-[24%] h-[360px] w-[360px] rounded-full bg-[#FF6A14]/12 blur-[130px]" />
          <div className="absolute -left-24 bottom-[-90px] h-[300px] w-[340px] rounded-full bg-[#FF6A14]/8 blur-[120px]" />
        </div> */}

        <div className="hero-reveal-1 absolute left-4 top-5 z-20 w-[230px] rounded-lg border border-white/15 bg-[#0C1413]/85 p-3 backdrop-blur-md sm:left-8 sm:top-7 sm:w-[252px]">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#ECE7DD]/80">
            <span>Interview Readiness</span>
            <span className="font-mono text-[#FF6A14]">
              {isSpeaking ? "LIVE AI" : "READY"}
            </span>
          </div>

          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="font-mono text-xl font-bold tracking-tight text-white sm:text-2xl">
              {readiness}%
            </span>
            <span className="text-[11px] text-[#B8C8BE]">
              Adaptive engine active
            </span>
          </div>

          <div
            className="mt-2.5 grid grid-cols-16 gap-[2px]"
            aria-hidden="true"
          >
            {Array.from({ length: 16 }).map((_, idx) => {
              const filled = idx < Math.round((readiness / 100) * 16);
              return (
                <span
                  key={idx}
                  className={`h-3 rounded-[1px] transition-colors duration-300 ${
                    filled ? "bg-[#FF6A14]" : "bg-white/15"
                  }`}
                />
              );
            })}
          </div>
        </div>

        <div className="hero-reveal-1 pointer-events-none absolute right-4 top-20 z-20 hidden items-center gap-2.5 sm:flex lg:right-10 lg:top-28">
          <div className="flex items-center">
            <span className="size-1.5 rounded-full bg-[#ECE7DD]" />
            <span className="h-px w-10 bg-gradient-to-r from-[#ECE7DD]/70 to-[#ECE7DD]/20 lg:w-16" />
          </div>

          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-2xl font-black tracking-tighter text-white lg:text-3xl">
              02
            </span>
            <span className="text-xs font-semibold tracking-wide text-[#ECE7DD]/90 lg:text-sm">
              Neural Visor XV
            </span>
          </div>
        </div>

        <aside
          aria-label="Quick links"
          className="hero-reveal-2 absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-2.5 sm:flex lg:right-8"
        >
          <Link
            href="#tracks"
            aria-label="Interview Tracks"
            className="flex size-7 items-center justify-center rounded-[5px] border border-white/25 bg-[#0C1413]/80 font-mono text-[11px] font-bold text-[var(--accent)] transition-colors hover:border-[#FF6A14] hover:text-[#FF6A14]"
          >
            in
          </Link>
          <Link
            href="#labs"
            aria-label="Technical Labs"
            className="flex size-7 items-center justify-center rounded-[5px] border border-white/25 bg-[#0C1413]/80 font-mono text-[11px] font-bold text-[var(--accent)] transition-colors hover:border-[#FF6A14] hover:text-[#FF6A14]"
          >
            AI
          </Link>
          <Link
            href="#start"
            aria-label="Start Session"
            className="flex size-7 items-center justify-center rounded-[5px] border border-white/25 bg-[#0C1413]/80 font-mono text-[11px] font-bold text-[var(--accent)] transition-colors hover:border-[#FF6A14] hover:text-[#FF6A14]"
          >
            X
          </Link>
        </aside>

        <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-between px-5 pb-8 pt-28 sm:px-8 lg:grid lg:grid-cols-12 lg:items-center lg:px-14 lg:py-12">
          <div className="relative z-20 lg:col-span-6">
            <div className="hero-reveal-2 relative inline-block">
              <CornerBracket className="-left-4 -top-4" color="#FF6A14" />

              <h1 className="font-sans text-[clamp(2.55rem,6.4vw,5rem)] font-black uppercase leading-[0.94] tracking-[-0.035em] text-[#F5F1E9]">
                <span className="block">AI MOCK</span>
                <span className="block">INTERVIEW</span>
                <span className="block">SYSTEM OF</span>
                <span className="block text-[#F5F1E9]">
                  THE FUTURE<span className="text-[#FF6A14]">.</span>
                </span>
              </h1>

              <LinkTag
                href={ROUTES.register}
                label="Get started"
                className="mt-4"
              />

              <CornerBracket
                className="-bottom-4 -right-4 rotate-180"
                color="#ECE7DD"
              />
            </div>
          </div>
          <AnimatedChatBox />

          <div className="hero-reveal-2 relative z-10 mt-6 flex items-end justify-center lg:col-span-4 lg:mt-0 lg:justify-end">
            <AICharacter isSpeaking={isSpeaking} />
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-4 z-20 size-4 border-b-2 border-l-2 border-[#ECE7DD]/50 sm:bottom-6 sm:left-8"
        />

        <div className="hero-reveal-3 pointer-events-none absolute bottom-4 right-4 z-20 hidden text-right font-mono text-[10px] leading-tight text-[#ECE7DD]/65 sm:block lg:bottom-6 lg:right-8">
          <p>LAT : 0.23s</p>
          <p>ROUND : 02 / 04</p>
          <p>SCORE : {readiness} / 100</p>
        </div>
      </section>
    </>
  );
}
