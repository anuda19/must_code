import Link from "next/link";
import {
  ArrowUpRight,
  AudioLines,
  Book,
  BookImage,
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  MessageSquareText,
  Target,
} from "lucide-react";

import { ROUTES } from "@/lib/routes";
import LinkTag from "../ui/LinkTag";
import Backdrop from "../ui/Backdrop";

const evaluationAreas = [
  {
    icon: Code2,
    title: "Technical accuracy",
    description: "Correctness and command of core technical concepts.",
  },
  {
    icon: BrainCircuit,
    title: "Problem-solving",
    description:
      "How you approach unfamiliar problems and structure solutions.",
  },
  {
    icon: MessageSquareText,
    title: "Communication",
    description: "How clearly and naturally you explain your reasoning.",
  },
  {
    icon: Target,
    title: "Relevance and depth",
    description:
      "How well your answers address the prompt and show real understanding.",
    accent: true,
  },
  {
    icon: BookImage,
    title: "Your interview conversation",
    description:
      "Revisit your saved responses and review the discussion behind your evaluation.",
    accent: true,
  },
];

const improvementPoints = [
  {
    title: "Understand your strengths",
    text: "See which parts of your technical interview show strong, steady understanding.",
  },
  {
    title: "Identify improvement areas",
    text: "Spot gaps in technical knowledge, problem framing, or communication.",
  },
  {
    title: "Review your past sessions",
    text: "Use saved evaluations and transcripts to reflect on how you grow over time.",
  },
];

export default function PreparationRoadmap() {
  return (
    <section
      id="evaluation"
      className="relative overflow-hidden border-[var(--hud-border)] px-5 py-20 text-[var(--foreground)] sm:px-8 sm:py-24 lg:px-14 lg:py-10"
    >
      <Backdrop/>
      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Evaluation Preview Card */}
        <div className="order-2 lg:order-1">
          <div className="engineering-panel relative rounded-3xl p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:p-7">
            <div className="relative flex items-center justify-between gap-3 border-b border-[var(--hud-border)] pb-5">
              <div>
                <p className="eyebrow text-[10px]">Interview report</p>
                <h3 className="mt-2 text-lg font-extrabold tracking-tight text-[var(--porcelain-bright)]">
                  Performance evaluation
                </h3>
                <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                  Look beyond a single score to see how you answered
                </p>
              </div>

              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--hud-border)] bg-[var(--secondary)] text-[var(--accent)]">
                <ClipboardCheck className="size-5" />
              </div>
            </div>

            <div className="relative mt-6 space-y-3">
              {evaluationAreas.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-3.5 rounded-2xl border border-[var(--hud-border)] bg-[var(--secondary)]/65 p-3.5 transition-colors hover:border-[var(--porcelain)]/30 sm:gap-4 sm:p-4"
                  >
                    <div
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[var(--hud-accent-soft)] text-[var(--accent)]`}
                    >
                      <Icon className="size-4.5" strokeWidth={1.85} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-[var(--porcelain-bright)]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-5 text-[var(--muted-foreground)]">
                        {item.description}
                      </p>
                    </div>

                    <CheckCircle2
                      className={`size-4 shrink-0 text-[var(--accent)]`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="relative mt-5 flex items-center gap-3 rounded-2xl border border-[var(--accent)]/35 bg-[var(--hud-accent-soft)] p-3.5">
              <CheckCircle2 className="size-5 shrink-0 text-[var(--accent)]" />
              <p className="text-xs font-semibold leading-5 text-[var(--porcelain-bright)]">
                Turn feedback into a more focused next practice session.
              </p>
            </div>
          </div>
        </div>

        {/* Content Column */}
        <div className="order-1 lg:order-2">
          <p className="eyebrow">Understand your performance</p>

          <h2 className="mt-4 text-3xl font-black uppercase leading-[0.98] tracking-[-0.03em] text-[var(--porcelain-bright)] sm:text-4xl lg:text-5xl">
            Know what went well.
            <br />
            <span className="text-[var(--accent)]">Know what to improve.</span>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
            Finishing an interview is only part of the process. Understanding
            your answers is what helps you improve. XCode evaluates different
            aspects of your interview so you can look beyond a single score.
          </p>

          <div className="mt-8 space-y-4">
            {improvementPoints.map((item) => (
              <div
                key={item.title}
                className="hud-card flex items-start gap-3.5 rounded-2xl p-4"
              >
                <span className="mt-2 size-2 shrink-0 rounded-full bg-[var(--accent)]" />
                <div>
                  <h3 className="text-sm font-bold text-[var(--porcelain-bright)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <LinkTag
            href={ROUTES.register}
            label="Start your interview preparation"
            className="mt-8 px-10 py-5"
          />
        </div>
      </div>
    </section>
  );
}
