"use client";

import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  Bot,
  Brain,
  CheckCircle2,
  Compass,
  Lightbulb,
  MessageSquareText,
  Rocket,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { ROUTES } from "@/lib/routes";
import SectionTitle from "@/app/components/ui/Title";
import Backdrop from "@/app/components/ui/Backdrop";

const VALUES = [
  {
    icon: Target,
    title: "Practice with purpose",
    description:
      "Interview preparation should be focused on the skills and expectations of the role you're working toward, not random questions.",
  },
  {
    icon: Brain,
    title: "Understand, don't memorize",
    description:
      "We believe strong engineers are built through clear thinking, sound technical decisions, and the ability to explain their reasoning.",
  },
  {
    icon: Lightbulb,
    title: "Feedback that matters",
    description:
      "Practice becomes valuable when you can understand what went well, identify gaps, and make your next attempt better.",
  },
  {
    icon: Users,
    title: "Built for ambitious developers",
    description:
      "We're creating tools for developers who want to keep learning, challenge themselves, and take ownership of their growth.",
  },
];

const STEPS = [
  {
    number: "01",
    icon: Users,
    title: "Build your profile",
    description:
      "Tell us about your target role, experience level, target company, and technical skills.",
  },
  {
    number: "02",
    icon: AudioLines,
    title: "Practice with AI",
    description:
      "Take a voice-based technical mock interview with questions tailored to your profile.",
  },
  {
    number: "03",
    icon: MessageSquareText,
    title: "Review your performance",
    description:
      "Explore your interview transcript and AI-generated evaluation to understand your strengths and improvement areas.",
  },
];

const VISION = [
  {
    phase: "01",
    label: "Available today",
    title: "AI-powered interview practice",
    description:
      "Profile-driven technical interviews, real-time voice interaction, saved transcripts, and AI-generated performance evaluations.",
    current: true,
  },
  {
    phase: "02",
    label: "Future direction",
    title: "Deeper technical preparation",
    description:
      "Explore ways to expand technical practice, learning experiences, and preparation tools for different engineering roles.",
    current: false,
  },
  {
    phase: "03",
    label: "Long-term vision",
    title: "A broader developer ecosystem",
    description:
      "Our ambition is to help developers move beyond interview preparation toward building products, taking ownership, and creating ventures.",
    current: false,
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden text-[var(--porcelain-bright)]">
      {/* Hero */}
      <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pt-28 lg:px-12">
        <Backdrop />
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-medium text-[var(--foreground)]">
              <Bot className="size-4 text-[var(--accent)]" />
              A better way to prepare for technical interviews
            </div>

            <SectionTitle
              as="h1"
              align="center"
              title="Turn preparation into"
              highlight="real performance."
              className="mt-8"
            />

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted-foreground)] sm:text-lg">
              XCode helps developers prepare for technical interviews through
              realistic AI-powered practice, real-time voice conversations,
              and feedback that makes improvement easier to understand.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link
                href={ROUTES.register}
                className="group inline-flex h-12 items-center gap-2 rounded-xl border border-[var(--accent)]/75 bg-[var(--accent)] px-6 font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent-btn)] transition-all duration-200 hover:bg-[#FF7D33] hover:shadow-[0_12px_28px_rgba(255,106,20,0.3)]"
              >
                Start practicing
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="#how-it-works"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--porcelain-bright)]"
              >
                See how it works
              </Link>
            </div>

            <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 font-mono text-xs text-[var(--muted-foreground)]">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[var(--accent)]" />
                Profile-driven questions
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[var(--accent)]" />
                Real-time voice practice
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-[var(--accent)]" />
                AI performance feedback
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="px-5 py-16 sm:px-8 lg:px-12">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[0_18px_45px_rgba(0,0,0,0.65)] sm:p-10">
            <div className="pointer-events-none absolute -right-8 -top-8 text-[var(--foreground)]/5">
              <Target className="size-40" strokeWidth={1} />
            </div>

            <div className="relative">
              <div className="flex size-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] text-[var(--accent)]">
                <Target className="size-7" />
              </div>

              <p className="mt-8 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                Our mission
              </p>

              <SectionTitle
                as="h2"
                title="Make technical interview preparation"
                highlight="practical."
                className="mt-3 max-w-lg !text-2xl sm:!text-3xl lg:!text-4xl"
              />

              <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted-foreground)]">
                Knowing a concept and explaining it under interview pressure
                are two different things. XCode gives developers an
                opportunity to practice that experience, communicate their
                thinking, and review their performance in one place.
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[0_18px_45px_rgba(0,0,0,0.65)] sm:p-10">
            <div className="pointer-events-none absolute -right-8 -top-8 text-[var(--foreground)]/5">
              <Compass className="size-40" strokeWidth={1} />
            </div>

            <div className="relative">
              <div className="flex size-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] text-[var(--accent)]">
                <Rocket className="size-7" />
              </div>

              <p className="mt-8 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                Our vision
              </p>

              <SectionTitle
                as="h2"
                title="Help developers grow beyond"
                highlight="the interview."
                className="mt-3 max-w-lg !text-2xl sm:!text-3xl lg:!text-4xl"
              />

              <p className="mt-5 max-w-lg text-sm leading-7 text-[var(--muted-foreground)]">
                Interview readiness is a starting point, not the finish line.
                Our long-term ambition is to build a broader ecosystem that
                supports technical growth, product thinking, and the
                confidence to create something of your own.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              The experience
            </span>
            <SectionTitle
              as="h2"
              align="center"
              title="From profile to"
              highlight="performance review."
              className="mt-3 !text-2xl sm:!text-3xl lg:!text-4xl"
            />
            <p className="mt-4 text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
              A focused workflow designed to make every practice session
              meaningful.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-extrabold text-[var(--accent)]">
                      {step.number}
                    </span>
                    <div className="flex size-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]">
                      <Icon className="size-6" />
                    </div>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[var(--porcelain-bright)]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]/50 px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              What we believe
            </span>
            <SectionTitle
              as="h2"
              title="The principles behind"
              highlight="XCode."
              className="mt-3 !text-2xl sm:!text-3xl lg:!text-4xl"
            />
            <p className="mt-4 text-sm leading-7 text-[var(--muted-foreground)]">
              Our product decisions start with a simple idea: better
              preparation should lead to better understanding and stronger
              execution.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {VALUES.map((value) => {
              const Icon = value.icon;

              return (
                <div
                  key={value.title}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]">
                    <Icon className="size-6" />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[var(--porcelain-bright)]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section
        id="roadmap"
        className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              Looking ahead
            </span>
            <SectionTitle
              as="h2"
              align="center"
              title="Where we're"
              highlight="headed."
              className="mt-3 !text-2xl sm:!text-3xl lg:!text-4xl"
            />
            <p className="mt-4 text-sm leading-7 text-[var(--muted-foreground)]">
              We&apos;re building step by step. Here&apos;s the direction
              we&apos;re working toward.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {VISION.map((item) => (
              <div
                key={item.phase}
                className="flex flex-col rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-7 shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-sm font-extrabold text-[var(--accent)]">
                    PHASE {item.phase}
                  </span>
                  {item.current && (
                    <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--background)] px-3 py-1 font-mono text-[10px] font-bold uppercase text-[var(--foreground)]">
                      Current product
                    </span>
                  )}
                </div>

                <h3 className="mt-7 text-xl font-bold text-[var(--porcelain-bright)]">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-[var(--muted-foreground)]">
                  {item.description}
                </p>
                <div className="mt-7 border-t border-[var(--border)] pt-5 font-mono text-xs font-bold text-[var(--muted-foreground)]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-20 pt-4 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] px-6 py-14 text-center shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:px-12">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] text-[var(--accent)]">
            <Sparkles className="size-7" />
          </div>

          <SectionTitle
            as="h2"
            align="center"
            title="Your next interview deserves"
            highlight="better preparation."
            className="mx-auto mt-6 max-w-2xl !text-2xl sm:!text-3xl lg:!text-4xl"
          />
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
            Build your profile, start practicing, and get a clearer picture of
            your technical interview performance.
          </p>

          <Link
            href={ROUTES.register}
            className="group mt-8 inline-flex h-12 items-center gap-2 rounded-xl border border-[var(--accent)]/75 bg-[var(--accent)] px-7 font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent-btn)] transition-all duration-200 hover:bg-[#FF7D33] hover:shadow-[0_12px_28px_rgba(255,106,20,0.3)]"
          >
            Get started
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}