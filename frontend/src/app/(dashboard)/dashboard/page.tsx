import { getUserProfile } from "@/lib/server/user";
import StartButton from "./_components/Core/StartButton";
import Dashboard from "./_components/Dashboard";

const DashboardPage = async () => {
  const user = await getUserProfile()
  return (
    <div className="mx-auto w-full max-w-[1560px] bg-transparent text-[var(--porcelain-bright)]">
      {/* Futuristic Bento HUD Header */}
      <header className="relative mb-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Main Telemetry Title Bento */}
        <div className="relative flex flex-col justify-between gap-5 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 backdrop-blur-md sm:p-7 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
              <span className="size-2 rounded-full bg-[var(--accent)]" />
              Neural Telemetry Grid
            </span>

            {/* Segmented Readiness Meter */}
            <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)]/80 px-3 py-1.5">
              <span className="text-[11px] font-medium text-[var(--muted-foreground)]">
                Engine
              </span>
              <div className="flex items-center gap-1" aria-hidden="true">
                {Array.from({ length: 8 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-2.5 w-1.5 rounded-[2px] ${
                      idx < 6 ? "bg-[var(--accent)]" : "bg-[var(--border)]"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold tabular-nums text-[var(--porcelain-bright)]">
                ACTIVE
              </span>
            </div>
          </div>

          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[var(--porcelain-bright)] sm:text-4xl lg:text-[42px] lg:leading-[1.08]">
              Interview <span className="text-[var(--accent)]">Telemetry</span>
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)] sm:text-[15px]">
              Track score progression, inspect multi-axis skill geometry, and
              launch your next mock interview from one modular workspace.
            </p>
          </div>
        </div>

        {/* Visor & Session Launcher Bento */}
        <div className="flex flex-col justify-between gap-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-6 backdrop-blur-md sm:p-7 lg:col-span-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                Visor Core
              </p>
              <p className="mt-1 text-base font-bold text-[var(--porcelain-bright)]">
                Ready for voice simulation
              </p>
            </div>

            {/* Minimal Futuristic Visor Character SVG */}
            <svg
              viewBox="0 0 64 64"
              className="size-14 shrink-0"
              role="img"
              aria-label="AI Visor emblem"
            >
              <rect
                x="6"
                y="6"
                width="52"
                height="52"
                rx="16"
                fill="var(--background)"
                stroke="var(--border)"
              />
              <path
                d="M18 24C18 17.5 24.3 13 32 13C39.7 13 46 17.5 46 24V31H18V24Z"
                fill="var(--porcelain-bright)"
                opacity="0.9"
              />
              <rect
                x="16"
                y="23"
                width="32"
                height="13"
                rx="6"
                fill="var(--background)"
                stroke="var(--accent)"
                strokeWidth="1.5"
              />
              <circle cx="27" cy="29.5" r="2" fill="var(--accent)" />
              <circle cx="37" cy="29.5" r="2" fill="var(--accent)" />
              <path
                d="M15 39C20 43.5 44 43.5 49 39"
                stroke="var(--accent)"
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
            <StartButton userProfile={user?.profile} />
          </div>
        </div>
      </header>

      <Dashboard />
    </div>
  );
};

export default DashboardPage;
