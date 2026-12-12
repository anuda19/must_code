"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  CalendarDays,
  Compass,
  LoaderCircle,
  Target,
  Video,
} from "lucide-react";

import {
  DashboardData,
  getDashboardOverview,
  Period,
} from "@/actions/dashboard/dashboard-overview-action";
import { formatFullDate } from "@/lib/common";

const DynamicTrendChart = dynamic(() => import("./Core/AnalyticChart"), {
  loading: () => (
    <div className="grid h-full place-items-center">
      <LoaderCircle className="size-6 animate-spin text-[var(--accent)]" />
    </div>
  ),
});

const DynamicRadarChart = dynamic(() => import("./Core/SkillRadarChart"), {
  loading: () => (
    <div className="grid h-full place-items-center">
      <LoaderCircle className="size-6 animate-spin text-[var(--accent)]" />
    </div>
  ),
});

/* =========================================
   BENTO STAT TILE
========================================= */

function BentoStatTile({
  label,
  value,
  sublabel,
  icon: Icon,
  change,
  featured = false,
}: {
  label: string;
  value: string;
  sublabel: string;
  icon: typeof Video;
  change?: number | null;
  featured?: boolean;
}) {
  return (
    <div
      className={`flex flex-col justify-between rounded-3xl border p-5 transition-colors duration-200 sm:p-6 "border-[var(--border)] bg-[var(--surface)]/90 text-[var(--porcelain-bright)] hover:border-[var(--foreground)]/25`}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={`text-xs font-semibold tracking-wide ${
            featured ? "text-[var(--accent-btn)]/85" : "text-[var(--muted-foreground)]"
          }`}
        >
          {label}
        </span>

        <span
          className={`grid size-9 place-items-center rounded-full border ${
            featured
              ? "border-[var(--accent-btn)]/25 bg-[var(--accent-btn)]/10 text-[var(--accent-btn)]"
              : "border-[var(--border)] bg-[var(--background)] text-[var(--accent)]"
          }`}
        >
          <Icon className="size-4" />
        </span>
      </div>

      <div className="my-4 flex items-baseline justify-between gap-2">
        <span className="text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">
          {value}
        </span>

        {change != null && (
          <span
            className={`inline-flex items-center gap-0.5 rounded-full px-2.5 py-0.5 text-xs font-bold tabular-nums ${
              featured
                ? "bg-[var(--accent-btn)]/15 text-[var(--accent-btn)]"
                : change > 0
                  ? "bg-[var(--accent)]/15 text-[var(--accent)]"
                  : "bg-[var(--background)] text-[var(--muted-foreground)]"
            }`}
          >
            {change > 0 ? (
              <ArrowUpRight className="size-3.5" />
            ) : change < 0 ? (
              <ArrowDownRight className="size-3.5" />
            ) : null}
            {change > 0 ? `+${change}` : change}
          </span>
        )}
      </div>

      <p
        className={`text-xs ${
          featured ? "text-[var(--accent-btn)]/85" : "text-[var(--muted-foreground)]"
        }`}
      >
        {sublabel}
      </p>
    </div>
  );
}

/* =========================================
   RADIAL PROGRESS GAUGE (SEMI-ARC BENTO)
========================================= */

function RadialScoreGauge({ score }: { score: number | null }) {
  const safeScore = score != null ? Math.min(100, Math.max(0, score)) : 0;
  const radius = 64;
  const circumference = Math.PI * radius;
  const dashOffset = circumference - (safeScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <svg
        viewBox="0 0 160 96"
        className="w-full max-w-[200px] overflow-visible"
        role="img"
        aria-label="Average skill readiness gauge"
      >
        <path
          d="M 16 82 A 64 64 0 0 1 144 82"
          fill="none"
          stroke="var(--border)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M 16 82 A 64 64 0 0 1 144 82"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          className="transition-all duration-700"
        />
      </svg>

      <div className="-mt-9 text-center">
        <p className="text-3xl font-extrabold tabular-nums text-[var(--porcelain-bright)]">
          {score != null ? `${score}%` : "—"}
        </p>
        <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
          Composite Skill Index
        </p>
      </div>
    </div>
  );
}

/* =========================================
   DASHBOARD BENTO WORKSPACE
========================================= */

export default function Dashboard() {
  const [period, setPeriod] = useState<Period>("30d");
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError(null);

      try {
        const response = await getDashboardOverview(period);

        if (!response.success || !response.data) {
          throw new Error(response.message ?? "Failed to load dashboard data.");
        }

        if (active) {
          setData(response.data);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load dashboard data.",
          );
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadDashboard();

    return () => {
      active = false;
    };
  }, [period]);

  const stats = data?.stats;
  const scoredSkills =
    data?.skills.filter((skill) => skill.score != null) ?? [];

  const averageSkillScore =
    scoredSkills.length > 0
      ? Math.round(
          scoredSkills.reduce((total, skill) => total + (skill.score ?? 0), 0) /
            scoredSkills.length,
        )
      : null;

  return (
    <main className="space-y-4 pb-12">
      {/* Row 1: 4-Card Bento KPI Strip */}
      <section
        aria-label="Performance summary"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <BentoStatTile
          label="Completed Interviews"
          value={
            loading && !data ? "—" : String(stats?.completedInterviews ?? 0)
          }
          sublabel="All evaluated sessions"
          icon={Video}
          featured
        />

        <BentoStatTile
          label="Average Score"
          value={
            stats?.averageScore != null ? `${stats.averageScore}/100` : "—"
          }
          sublabel={`${stats?.evaluatedInPeriod ?? 0} evaluations in ${period}`}
          icon={Target}
          change={stats?.scoreChange}
        />

        <BentoStatTile
          label="Personal Best"
          value={stats?.bestScore != null ? `${stats.bestScore}/100` : "—"}
          sublabel={`Highest score in ${period}`}
          icon={Award}
        />

        <BentoStatTile
          label="Skill Dimensions"
          value={String(scoredSkills.length)}
          sublabel={`${data?.skills.length ?? 0} total rubric pillars`}
          icon={BrainCircuit}
        />
      </section>

      {/* Row 2: Main Bento Grid (Score Progression + Radar Balance + Radial Gauge) */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 sm:p-6 lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[var(--porcelain-bright)]">
                Score Progression
              </h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                Performance trend across your selected timeframe
              </p>
            </div>

            <div className="flex items-center gap-1 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-1">
              {(["7d", "30d", "90d"] as const).map((value) => (
                <button
                  type="button"
                  key={value}
                  onClick={() => setPeriod(value)}
                  aria-pressed={period === value}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                    period === value
                      ? "bg-[var(--accent)] text-[var(--accent-btn)]"
                      : "text-[var(--muted-foreground)] hover:text-[var(--porcelain-bright)]"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="my-4 h-[260px] w-full">
            {loading && !data ? (
              <div className="grid h-full place-items-center">
                <LoaderCircle className="size-6 animate-spin text-[var(--accent)]" />
              </div>
            ) : data?.scoreTrend.length ? (
              <DynamicTrendChart data={data} />
            ) : (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--background)]/50 px-4 text-center">
                <BarChart3 className="size-5 text-[var(--accent)]" />
                <p className="mt-2.5 text-sm font-semibold text-[var(--porcelain-bright)]">
                  No scores for this period yet
                </p>
                <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                  Complete and evaluate an interview to see your curve.
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border)] pt-3.5 text-xs text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-[var(--accent)]" />
              Evaluation score
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-3.5 text-[var(--accent)]" />
              {period}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold tracking-tight text-[var(--porcelain-bright)]">
                  Competency Radar
                </h2>
                <p className="text-xs text-[var(--muted-foreground)]">
                  Multi-axis skill distribution
                </p>
              </div>
              <span className="grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--accent)]">
                <Compass className="size-4" />
              </span>
            </div>

            <div className="mt-3 h-[210px] w-full">
              {loading && !data ? (
                <div className="grid h-full place-items-center">
                  <LoaderCircle className="size-5 animate-spin text-[var(--accent)]" />
                </div>
              ) : scoredSkills.length >= 3 ? (
                <DynamicRadarChart skills={data?.skills ?? []} />
              ) : (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--background)]/50 px-3 text-center">
                  <p className="text-xs font-semibold text-[var(--porcelain-bright)]">
                    Radar unlocks with 3+ scored skills
                  </p>
                  <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">
                    Evaluate more sessions to map your footprint.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold tracking-tight text-[var(--porcelain-bright)]">
                Skill Readiness
              </h2>
              <span className="text-xs font-semibold text-[var(--muted-foreground)]">
                {scoredSkills.length} axes
              </span>
            </div>

            <RadialScoreGauge score={averageSkillScore} />
          </div>
        </div>
      </section>

      {/* Row 3: Skill Breakdown Bento + Recent Evaluations Bento */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 sm:p-6 lg:col-span-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[var(--porcelain-bright)]">
                Skill Breakdown
              </h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                Average rubric scores across evaluated sessions
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {(data?.skills ?? []).map((skill) => (
              <div
                key={skill.key}
                className="rounded-2xl border border-[var(--border)] bg-[var(--background)]/60 p-3.5"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="truncate text-sm font-semibold text-[var(--porcelain-bright)]">
                    {skill.label}
                  </span>
                  <span className="shrink-0 text-xs font-bold tabular-nums text-[var(--foreground)]">
                    {skill.score == null ? "—" : `${skill.score}/100`}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[var(--surface)]">
                  {skill.score != null && (
                    <div
                      className="h-full rounded-full bg-[var(--accent)] transition-all duration-500"
                      style={{
                        width: `${Math.min(100, Math.max(0, skill.score))}%`,
                      }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>

          {!loading &&
            !error &&
            data &&
            data.skills.every((skill) => skill.score == null) && (
              <div className="mt-4 rounded-2xl border border-dashed border-[var(--border)] bg-[var(--background)]/50 p-6 text-center">
                <p className="text-sm font-semibold text-[var(--porcelain-bright)]">
                  Skill scores will appear here
                </p>
                <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                  Complete an interview evaluation to see your breakdown.
                </p>
              </div>
            )}
        </div>

        {/* Recent Evaluations (6 cols) */}
        <div className="flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)]/90 p-5 sm:p-6 lg:col-span-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold tracking-tight text-[var(--porcelain-bright)]">
                Recent Evaluations
              </h2>
              <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                Latest saved mock interview assessments
              </p>
            </div>
            <span className="grid size-9 place-items-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)]">
              <CalendarDays className="size-4" />
            </span>
          </div>

          {data?.recentEvaluations.length ? (
            <div className="flex-1 space-y-3">
              {data.recentEvaluations.map((item) => (
                <Link
                  key={item.id}
                  href={`/mock-interviews/evaluation/${item.id}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--background)]/60 p-3.5 transition-colors hover:border-[var(--accent)]/60"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
                      <Video className="size-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--porcelain-bright)]">
                        Interview assessment
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                        {formatFullDate(item.evaluatedAt)}
                        {item.grade ? ` · ${item.grade}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <div className="text-right">
                      <p className="text-sm font-extrabold tabular-nums text-[var(--porcelain-bright)]">
                        {item.score == null ? "—" : `${item.score}/100`}
                      </p>
                      <p className="text-[11px] capitalize text-[var(--muted-foreground)]">
                        {item.status.toLowerCase()}
                      </p>
                    </div>
                    <span className="grid size-8 place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted-foreground)] transition-colors group-hover:border-[var(--accent)] group-hover:text-[var(--accent)]">
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] bg-[var(--background)]/50 px-5 py-12 text-center">
              <Video className="size-5 text-[var(--accent)]" />
              <p className="mt-2.5 text-sm font-semibold text-[var(--porcelain-bright)]">
                No completed evaluations yet
              </p>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                Your saved assessment results will appear here.
              </p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}