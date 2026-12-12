import Link from "next/link";
import {
  ArrowUpRight,
  AudioLines,
  Bot,
  Check,
  CircleHelp,
  Code2,
  Mic,
  MoreHorizontal,
} from "lucide-react";

import { ROUTES } from "@/lib/routes";
import LinkTag from "../ui/LinkTag";

const promptLines = [
  { width: "w-full", opacity: "opacity-60" },
  { width: "w-[83%]", opacity: "opacity-35" },
  { width: "w-[92%]", opacity: "opacity-50" },
  { width: "w-[62%]", opacity: "opacity-30" },
];

const benefits = [
  "Questions tailored to your interview profile",
  "Real-time voice-based interview practice",
  "Saved conversations and structured evaluations",
];

export default function InterviewPreview() {
  return (
    <section
      id="practice"
      className="relative overflow-hidden border-[var(--glass-border)] px-5 py-20 text-[var(--foreground)] sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <div>
          <p className="eyebrow">Practice with purpose</p>

          <h2 className="mt-4 text-3xl font-black uppercase leading-[0.96] tracking-[-0.03em] text-[var(--porcelain-bright)] sm:text-4xl lg:text-5xl">
            Get comfortable
            <br />
            <span className="text-[var(--accent)]">being challenged.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
            Technical interviews test more than what you know. They test how you
            approach unfamiliar problems, explain your reasoning, and respond to
            follow-up questions. Practice those skills through realistic AI-led
            conversations.
          </p>

          <div className="mt-8 space-y-3.5">
            {benefits.map((item) => (
              <div
                key={item}
                className="glass-pill flex items-start gap-3 rounded-2xl px-4 py-3"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Check className="size-3" strokeWidth={2.5} />
                </span>
                <span className="text-sm leading-6 text-[var(--muted-foreground)]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <LinkTag
            href={ROUTES.register}
            label="Try an AI interview"
            className="mt-8 px-10 py-5"
          />
        </div>

        {/* Glass Interview Session Console */}
        <div className="relative mx-auto w-full min-w-0 max-w-[640px]">
          <div className="glass-panel relative overflow-hidden rounded-3xl text-[var(--foreground)]">
            <div className="relative flex items-center justify-between gap-3 border-b border-[var(--glass-border)] px-4 py-4 sm:px-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Bot className="size-4" />
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-[var(--porcelain-bright)]">
                    AI Mock Interview
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                    Frontend Engineering
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 rounded-full border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-3 py-1">
                <span className="size-1.5 rounded-full bg-[var(--accent)]" />
                <span className="mono text-[10px] font-bold text-[var(--accent)]">
                  Preview
                </span>
              </div>
            </div>

            <div className="relative grid gap-0 sm:grid-cols-[minmax(0,1fr)_175px]">
              {/* Main Question */}
              <div className="min-w-0 p-4 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="mono text-[10px] font-bold tracking-[0.16em] text-[var(--muted-foreground)]">
                    QUESTION_001
                  </span>
                  <MoreHorizontal className="size-4 text-[var(--accent)]" />
                </div>

                <h3 className="mt-4 text-lg font-bold leading-7 text-[var(--porcelain-bright)] sm:text-xl">
                  How would you optimize a React application rendering thousands
                  of items?
                </h3>

                <div className="glass-pill mt-6 rounded-2xl p-4">
                  <div className="flex items-center gap-2 text-[var(--porcelain-bright)]">
                    <CircleHelp className="size-4 text-[var(--accent)]" />
                    <span className="text-xs font-bold">
                      Think through your approach
                    </span>
                  </div>

                  <div className="mt-4 space-y-2.5">
                    {promptLines.map((line, index) => (
                      <div
                        key={index}
                        className={`h-1.5 rounded-full bg-[var(--accent)] ${line.width} ${line.opacity}`}
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-[10px] leading-5 text-[var(--muted-foreground)]">
                    Consider rendering cost, profiling, and list virtualization.
                  </p>
                </div>

                <div className="glass-pill mt-5 flex items-center gap-3 rounded-2xl p-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <AudioLines className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[var(--porcelain-bright)]">
                      Your response
                    </p>
                    <p className="mt-1 text-[10px] leading-4 text-[var(--muted-foreground)]">
                      Explain your reasoning out loud
                    </p>
                  </div>

                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-foreground)]">
                    <Mic className="size-4" />
                  </div>
                </div>
              </div>

              {/* Session Context */}
              <aside className=" border-[var(--glass-border)] bg-[var(--glass-surface)] p-4 sm:border-l sm:-0 sm:p-5">
                <p className="mono text-[10px] font-bold tracking-[0.15em] text-[var(--muted-foreground)]">
                  SESSION FOCUS
                </p>

                <div className="mt-5 flex items-center gap-2.5">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Code2 className="size-4" />
                  </div>
                  <span className="text-xs font-semibold text-[var(--porcelain-bright)]">
                    Technical skills
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2.5">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]">
                    <AudioLines className="size-4" />
                  </div>
                  <span className="text-xs font-semibold text-[var(--porcelain-bright)]">
                    Voice practice
                  </span>
                </div>

                <div className="glass-pill mt-6 rounded-2xl p-3.5">
                  <p className="text-xs font-bold text-[var(--porcelain-bright)]">
                    Interview tip
                  </p>
                  <p className="mt-2 text-[10px] leading-5 text-[var(--muted-foreground)]">
                    Take your time. Explain the reasoning behind your answer,
                    not just the final solution.
                  </p>
                </div>
              </aside>
            </div>

            <div className="relative flex flex-wrap items-center justify-between gap-2  border-[var(--glass-border)] px-4 py-3.5 sm:px-6">
              <span className="mono text-[10px] text-[var(--muted-foreground)]">
                Illustrative interface
              </span>

              <div className="flex items-center gap-1.5 text-[10px] font-bold text-[var(--accent)]">
                <span className="size-1.5 rounded-full bg-[var(--accent)]" />
                Practice at your pace
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
