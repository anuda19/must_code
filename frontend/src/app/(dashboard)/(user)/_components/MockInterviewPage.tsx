"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, MotionConfig } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  BotIcon,
  CheckCircle2,
  Clock,
  CodeSquare,
  FileText,
  LoaderCircle,
  Mic,
  ShieldCheck,
  Sparkles,
  Volume2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ROUTES } from "@/lib/routes";
import AICharacter from "@/app/components/AICharacter";
import AnimatedChatBox from "@/app/components/ui/AnimatedChatBox";

type MockInterviewPageProps = {
  ended: boolean;
  loading: boolean;
  error: string | null;
  startInterview: () => void;
};

const EASE_FUTURISTIC: [number, number, number, number] = [0.19, 1, 0.22, 1];

export default function MockInterviewPage({
  ended,
  loading,
  error,
  startInterview,
}: MockInterviewPageProps) {
  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen w-full overflow-hidden text-[var(--porcelain-bright)] antialiased sm:px-6">
        {/* Ambient futuristic radial glows using CSS vars */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-44 left-1/2 -z-10 h-[420px] w-[640px] -translate-x-1/2 rounded-full blur-[130px]"
          style={{ background: "var(--spiral-glow)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-[40%] -z-10 h-[320px] w-[320px] rounded-full blur-[120px]"
          style={{ background: "var(--spiral-glow)" }}
        />

        <div className="mx-auto max-w-6xl space-y-6 pb-12">
          {/* Top Futuristic Header */}
          <motion.header
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_FUTURISTIC }}
            className="flex flex-col gap-4 border-b border-[var(--border)] pb-5 sm:mb-8 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--panel-elevated)] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                <BotIcon className="size-3.5" />
                X-Code LiveKit Arena
              </p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-[var(--porcelain-bright)] sm:text-3xl">
                Mock Interview
              </h1>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                Practice real-time technical interviews with voice-first AI
                evaluation.
              </p>
            </div>

            <Link
              href={ROUTES.mock_interview.evaluation}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-2.5 text-sm font-semibold text-[var(--porcelain-bright)] transition-all duration-200 hover:border-[var(--accent)]/60 hover:bg-[var(--panel-elevated)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <FileText className="size-4 text-[var(--accent)] transition-transform group-hover:scale-105" />
              <span>View Full Reports</span>
              <ArrowRight className="size-3.5 text-[var(--muted-foreground)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
            </Link>
          </motion.header>

          {/* Main Grid: Stage + Side Telemetry */}
          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(300px,0.8fr)] lg:items-start">
            <motion.section
              aria-labelledby="interview-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: EASE_FUTURISTIC }}
            >
              <Card className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface-glass)] text-[var(--porcelain-bright)] shadow-xl backdrop-blur-md">
                {/* Top accent bar */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-10 top-0 h-[2px] rounded-full bg-[var(--accent)]/80"
                />

                <CardContent className="flex flex-col items-center px-5 py-6 text-center sm:px-9 sm:py-10">
                  <div className="mb-6 flex w-full max-w-xl flex-col-reverse items-center justify-center gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
                    <AnimatedChatBox />
                    <div className="relative flex shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--panel-elevated)] p-2">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 rounded-full blur-xl"
                        style={{ background: "var(--spiral-glow)" }}
                      />
                      <div className="relative z-10">
                        <AICharacter width={120} height={144} />
                      </div>
                    </div>
                  </div>

                  {/* Status Pill */}
                  <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--panel-elevated)] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                    <CodeSquare className="size-3 text-[var(--accent)]" />
                    {ended ? "Session completed" : "Interactive voice link"}
                  </p>

                  <h2
                    id="interview-heading"
                    className="text-xl font-bold tracking-tight text-[var(--porcelain-bright)] sm:text-2xl"
                  >
                    {ended
                      ? "Ready for another attempt?"
                      : "Ready for your session?"}
                  </h2>

                  <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--muted-foreground)] sm:text-sm">
                    {ended
                      ? "Your previous session has ended. Launch a fresh technical round whenever you are ready."
                      : "Walk through architecture, debugging, and trade-offs with live AI voice responses."}
                  </p>

                  {error && (
                    <div
                      role="alert"
                      className="mt-5 flex w-full max-w-md items-start gap-3 rounded-2xl border border-[var(--telemetry-warn)]/40 bg-[var(--panel-elevated)] p-3.5 text-left"
                    >
                      <AlertCircle className="mt-0.5 size-4 shrink-0 text-[var(--telemetry-warn)]" />
                      <p className="min-w-0 flex-1 text-xs leading-5 text-[var(--porcelain-bright)]">
                        {error}
                      </p>
                    </div>
                  )}

                  <Button
                    type="button"
                    onClick={startInterview}
                    disabled={loading}
                    className="mt-5 h-12 w-full rounded-2xl border-0 bg-[var(--accent)] font-bold text-[var(--accent-btn)] shadow-lg transition-all duration-200 hover:scale-[1.01] hover:opacity-95 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:max-w-sm"
                  >
                    {loading ? (
                      <>
                        <LoaderCircle className="mr-2 size-4 animate-spin" />
                        Connecting to interview...
                      </>
                    ) : (
                      <>
                        <Mic className="mr-2 size-4" />
                        {ended ? "Start New Interview" : "Start Interview"}
                        <ArrowRight className="ml-1.5 size-4" />
                      </>
                    )}
                  </Button>

                  <div className="mt-5 flex max-w-md items-start justify-center gap-2 text-left text-xs leading-5 text-[var(--muted-foreground)]">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-[var(--telemetry-positive)]" />
                    <span>
                      Microphone permission is requested at start. Real-time
                      audio streams securely over LiveKit.
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.section>

            {/* Right Telemetry & Checklist Rail */}
            <motion.aside
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: EASE_FUTURISTIC }}
              className="space-y-4"
            >
              <Card className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--porcelain-bright)]">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                    Session Telemetry
                  </h3>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel-elevated)] p-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
                        <Clock className="size-3.5 text-[var(--accent)]" />
                        Duration
                      </div>
                      <p className="mt-1.5 text-sm font-bold text-[var(--porcelain-bright)]">
                        ~15 minutes
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--panel-elevated)] p-3.5">
                      <div className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
                        <Volume2 className="size-3.5 text-[var(--accent)]" />
                        Format
                      </div>
                      <p className="mt-1.5 text-sm font-bold text-[var(--porcelain-bright)]">
                        Live voice
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 text-[var(--porcelain-bright)]">
                <CardContent className="p-5 sm:p-6">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--muted-foreground)]">
                    Pre-Flight Checklist
                  </h3>

                  <ul className="mt-4 space-y-3.5">
                    <li className="flex items-start gap-3 rounded-2xl border border-[var(--border)]/70 bg-[var(--panel-elevated)]/70 p-3">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--telemetry-positive)]" />
                      <div>
                        <p className="text-xs font-semibold text-[var(--porcelain-bright)] sm:text-sm">
                          Quiet environment
                        </p>
                        <p className="mt-0.5 text-xs leading-5 text-[var(--muted-foreground)]">
                          Minimize ambient noise for crisp speech recognition.
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 rounded-2xl border border-[var(--border)]/70 bg-[var(--panel-elevated)]/70 p-3">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--telemetry-positive)]" />
                      <div>
                        <p className="text-xs font-semibold text-[var(--porcelain-bright)] sm:text-sm">
                          Headphones recommended
                        </p>
                        <p className="mt-0.5 text-xs leading-5 text-[var(--muted-foreground)]">
                          Prevent speaker echo during back-and-forth answers.
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 rounded-2xl border border-[var(--border)]/70 bg-[var(--panel-elevated)]/70 p-3">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--telemetry-positive)]" />
                      <div>
                        <p className="text-xs font-semibold text-[var(--porcelain-bright)] sm:text-sm">
                          Think aloud clearly
                        </p>
                        <p className="mt-0.5 text-xs leading-5 text-[var(--muted-foreground)]">
                          State assumptions and trade-offs as you reason.
                        </p>
                      </div>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </motion.aside>
          </div>

          <footer className="flex flex-col gap-1 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted-foreground)] sm:flex-row sm:items-center sm:justify-between">
            <span>X-Code Mock Interview · Voice Session</span>
            <span>
              Session transcripts generate your post-interview rubric report.
            </span>
          </footer>
        </div>
      </main>
    </MotionConfig>
  );
}
