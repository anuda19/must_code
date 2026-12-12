"use client";

export interface AICharacterProps {
  isSpeaking?: boolean;
  width? : number;
  height? : number;
}

export function AICharacter({ isSpeaking, width=500, height=540 }: AICharacterProps) {
  return (
    <div style={{height, width}} className={`ai-float-breath relative mx-auto flex w-full max-w-[440px] items-end justify-center`}>
      {/* Soft ambient rim light behind the character (no card/box) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-1/2 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#FF6A14]/15 blur-[110px] sm:h-[380px] sm:w-[380px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[18%] left-1/2 h-[220px] w-[260px] -translate-x-1/2 rounded-full bg-[#16403D]/45 blur-[95px]"
      />

      <svg
        viewBox="0 0 520 620"
        fill="none"
        className="relative z-10 h-auto w-full select-none drop-shadow-[0_28px_55px_rgba(0,0,0,0.85)]"
        role="img"
        aria-label="Futuristic armored AI interviewer with reflective cyber visor and warm amber collar"
      >
        <defs>
          {/* Metallic off-white / porcelain-titanium helmet shell */}
          <linearGradient
            id="helmetShell"
            x1="150"
            y1="45"
            x2="375"
            y2="255"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5F1E9" />
            <stop offset="48%" stopColor="#C8C4BA" />
            <stop offset="82%" stopColor="#6E7471" />
            <stop offset="100%" stopColor="#2A3230" />
          </linearGradient>

          {/* Dark obsidian-mallard reflective visor */}
          <linearGradient
            id="cyberVisor"
            x1="175"
            y1="115"
            x2="365"
            y2="310"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1B2827" />
            <stop offset="45%" stopColor="#0A1110" />
            <stop offset="100%" stopColor="#050808" />
          </linearGradient>

          {/* Warm kumquat / amber fabric scarf & collar */}
          <linearGradient
            id="amberScarf"
            x1="145"
            y1="295"
            x2="395"
            y2="435"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FF8A3D" />
            <stop offset="52%" stopColor="#FF6A14" />
            <stop offset="100%" stopColor="#9E3704" />
          </linearGradient>

          {/* Dark tactical armor shoulder & chest */}
          <linearGradient
            id="tacticalArmor"
            x1="90"
            y1="380"
            x2="430"
            y2="620"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#202E2C" />
            <stop offset="55%" stopColor="#101817" />
            <stop offset="100%" stopColor="#060909" />
          </linearGradient>

          {/* Visor reflection streak */}
          <linearGradient
            id="visorReflection"
            x1="190"
            y1="120"
            x2="280"
            y2="275"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#ECE7DD" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#ECE7DD" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#ECE7DD" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* ================= UPPER ARMORED HELMET ================= */}
        <path
          d="M168 158C168 92 214 54 276 54C338 54 382 94 385 162L394 222L356 205C335 150 288 122 222 128L168 158Z"
          fill="url(#helmetShell)"
        />
        {/* Helmet crown ridge & subtle battle/wear marks */}
        <path
          d="M210 66C248 56 302 58 342 84"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M235 82L252 77M318 96L334 108M275 64L284 71"
          stroke="#18332F"
          strokeOpacity="0.38"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Side Ear / Comm Pod (Left side of character from viewer's right) */}
        <g>
          <ellipse
            cx="374"
            cy="206"
            rx="28"
            ry="38"
            transform="rotate(-12 374 206)"
            fill="#1D2726"
            stroke="#9BA39F"
            strokeWidth="2"
          />
          <ellipse
            cx="376"
            cy="206"
            rx="16"
            ry="24"
            transform="rotate(-12 376 206)"
            fill="#0B1110"
            stroke="#FF6A14"
            strokeOpacity="0.65"
            strokeWidth="1.5"
          />
          {/* Subtle orange telemetry pip on helmet side */}
          <rect x="342" y="152" width="5" height="9" rx="1" fill="#FF6A14" />
        </g>

        {/* ================= DARK CYBER VISOR & MOUTH VOCALIZER ================= */}
        <path
          d="M174 156L228 128C284 123 332 146 354 196L364 256C366 286 346 312 316 322L284 334L238 320L198 286C180 268 172 242 174 212V156Z"
          fill="url(#cyberVisor)"
          stroke="#394644"
          strokeWidth="1.5"
        />

        {/* Subtle visor light reflection */}
        <path
          d="M192 160L235 138L266 282L204 268L192 160Z"
          fill="url(#visorReflection)"
        />

        {/* Animated Visor Scan Line */}
        <g className="ai-visor-scan">
          <line
            x1="196"
            y1="205"
            x2="346"
            y2="195"
            stroke="#FF6A14"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
        </g>

        {/* Jaw / Chin Armor Guard */}
        <path
          d="M214 294L246 322L282 334L324 316L334 282L306 298L276 308L244 298L214 294Z"
          fill="#8E9490"
          stroke="#2A3331"
          strokeWidth="1.5"
        />

        {/* Mouth / Vocalizer Array (Pulses in sync with page-load typing text) */}
        <g transform="translate(248, 276)">
          <rect
            x="-4"
            y="-5"
            width="56"
            height="12"
            rx="6"
            fill="#070C0B"
            stroke="#FF6A14"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <g className={isSpeaking ? "ai-vocal-pulse" : "ai-vocal-idle"}>
            <rect x="4" y="-1" width="5" height="4" rx="2" fill="#FF6A14" />
            <rect x="12" y="-3" width="5" height="8" rx="2.5" fill="#FF8A3D" />
            <rect x="20" y="-4" width="6" height="10" rx="3" fill="#FF6A14" />
            <rect x="29" y="-3" width="5" height="8" rx="2.5" fill="#FF8A3D" />
            <rect x="37" y="-1" width="5" height="4" rx="2" fill="#FF6A14" />
          </g>
        </g>

        {/* ================= WARM KUMQUAT / AMBER SCARF & COLLAR ================= */}
        <path
          d="M156 294C186 286 218 308 248 326C282 342 322 332 356 308C384 290 408 306 412 338C416 372 396 414 362 432C312 456 226 452 174 422C146 406 136 368 142 332C145 314 148 300 156 294Z"
          fill="url(#amberScarf)"
        />
        {/* Scarf fabric folds & creases */}
        <path
          d="M172 328C214 358 278 368 348 340M162 368C218 402 296 408 378 374M208 416C256 432 308 428 352 408"
          stroke="#692202"
          strokeOpacity="0.48"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M180 322C220 350 280 358 344 332"
          stroke="#FFB37A"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* ================= TACTICAL ARMORED TORSO & SHOULDERS ================= */}
        <path
          d="M54 620C64 510 104 435 178 414C228 442 314 446 364 416C438 442 478 515 488 620H54Z"
          fill="url(#tacticalArmor)"
        />

        {/* Left Shoulder Pauldron Armor Plate */}
        <path
          d="M72 485C84 440 124 414 176 414L198 468L142 528L82 520L72 485Z"
          fill="#1B2624"
          stroke="#5C6966"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />

        {/* Right Shoulder Pauldron Armor Plate */}
        <path
          d="M468 485C456 440 416 414 364 414L342 468L398 528L458 520L468 485Z"
          fill="#1B2624"
          stroke="#5C6966"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />

        {/* Subtle chest / collar harness lines */}
        <path
          d="M214 446L242 536M326 446L298 536"
          stroke="#495754"
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        <circle cx="270" cy="492" r="5" fill="#FF6A14" fillOpacity="0.85" />
      </svg>
    </div>
  );
}

export default AICharacter;