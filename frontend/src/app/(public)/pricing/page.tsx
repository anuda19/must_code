"use client";

import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  Brain,
  Check,
  ChevronDown,
  Clock3,
  DollarSign,
  FileText,
  HelpCircle,
  MessageSquareText,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { useState } from "react";
import { ROUTES } from "@/lib/routes";
import SectionTitle from "@/app/components/ui/Title";

const INCLUDED = [
  {
    icon: Users,
    title: "Personalized profile",
    description:
      "Set your target role, experience level, company, and technical skills.",
  },
  {
    icon: Brain,
    title: "AI technical interviews",
    description:
      "Practice with questions tailored to your professional profile.",
  },
  {
    icon: AudioLines,
    title: "Real-time voice interaction",
    description:
      "Experience an interview conversation instead of simply reading questions.",
  },
  {
    icon: FileText,
    title: "Saved interview transcripts",
    description:
      "Revisit your interview conversations after each completed session.",
  },
  {
    icon: Target,
    title: "AI-generated evaluations",
    description:
      "Review feedback across technical accuracy, problem-solving, communication, relevance, and depth.",
  },
  {
    icon: MessageSquareText,
    title: "Performance insights",
    description:
      "Understand your strengths and identify areas that deserve more practice.",
  },
];

const FAQS = [
  {
    question: "Does XCode currently have paid plans?",
    answer:
      "Paid subscription plans and billing options have not been published yet. This page describes the current interview preparation experience rather than advertising unavailable plans.",
  },
  {
    question: "What can I do with XCode?",
    answer:
      "You can create a professional profile, take AI-powered technical mock interviews with real-time voice interaction, revisit saved transcripts, and review AI-generated interview evaluations.",
  },
  {
    question: "How are interviews personalized?",
    answer:
      "Your profile information, including your target job role, experience level, target company, and skills, helps shape the interview experience.",
  },
  {
    question: "Can I review my previous interviews?",
    answer:
      "Completed interview sessions are saved so you can revisit their transcripts and available evaluations.",
  },
  {
    question: "Does XCode guarantee a job offer?",
    answer:
      "No. XCode is a preparation tool. It can help you practice and understand your performance, but hiring outcomes depend on many factors outside the platform.",
  },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="relative overflow-hidden px-5 pb-20 pt-16 text-[var(--porcelain-bright)] sm:px-8 sm:pt-24 lg:px-12">
      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-medium text-[var(--foreground)]">
            <DollarSign className="size-4 text-[var(--accent)]" />
            Straightforward access
          </div>

          <SectionTitle
            as="h1"
            align="center"
            title="Invest in better"
            highlight="interview preparation."
            className="mt-7"
          />

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[var(--muted-foreground)] sm:text-lg">
            Get a more realistic way to practice technical interviews, review
            your performance, and understand where you can improve.
          </p>
        </header>

        {/* Current availability */}
        <section className="mt-14">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
            <div className="grid md:grid-cols-[1fr_0.8fr]">
              <div className="p-7 sm:p-10">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--background)] px-3 py-1.5 font-mono text-[11px] font-bold uppercase text-[var(--foreground)]">
                  <Check className="size-3.5 text-[var(--accent)]" />
                  Current product access
                </div>

                <SectionTitle
                  as="h2"
                  title="Start with the"
                  highlight="essentials."
                  className="mt-6 !text-2xl sm:!text-3xl lg:!text-4xl"
                />

                <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                  The core XCode interview preparation experience is available
                  to explore. Create your profile and experience the workflow
                  before choosing how you want to prepare.
                </p>

                <ul className="mt-7 space-y-3">
                  {[
                    "Create your interview profile",
                    "Practice with AI-powered technical interviews",
                    "Use real-time voice interaction",
                    "Review transcripts and AI evaluations",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium text-[var(--foreground)]"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--accent)]">
                        <Check className="size-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href={ROUTES.register}
                  className="group mt-8 inline-flex h-12 items-center gap-2 rounded-xl border border-[var(--accent)]/75 bg-[var(--accent)] px-6 font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent-btn)] transition-all duration-200 hover:bg-[#FF7D33] hover:shadow-[0_12px_28px_rgba(255,106,20,0.3)]"
                >
                  Create your account
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>

              <div className="flex flex-col justify-center border-t border-[var(--border)] bg-[var(--background)]/75 p-7 sm:p-10 md:border-l md:border-t-0">
                <div className="flex size-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
                  <DollarSign className="size-7" />
                </div>

                <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
                  Subscription information
                </p>

                <h3 className="mt-3 text-2xl font-bold text-[var(--porcelain-bright)]">
                  Paid plans are not published yet.
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                  We&apos;ll share subscription options and billing details here
                  when they are officially available.
                </p>

                <div className="mt-6 flex items-center gap-2 font-mono text-xs font-semibold text-[var(--foreground)]">
                  <ShieldCheck className="size-4 text-[var(--accent)]" />
                  No invented prices or hidden plan claims
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              The platform
            </span>
            <SectionTitle
              as="h2"
              align="center"
              title="Everything starts with"
              highlight="better practice."
              className="mt-3 !text-2xl sm:!text-3xl lg:!text-4xl"
            />
            <p className="mt-4 text-sm leading-7 text-[var(--muted-foreground)]">
              Explore the core capabilities that make up the current XCode
              interview workflow.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {INCLUDED.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_18px_45px_rgba(0,0,0,0.55)]"
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]">
                    <Icon className="size-6 text-[var(--accent)]" />
                  </div>
                  <h3 className="mt-5 text-base font-bold text-[var(--porcelain-bright)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--muted-foreground)]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto mt-24 max-w-3xl">
          <div className="text-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)]">
              <HelpCircle className="size-6" />
            </div>
            <SectionTitle
              as="h2"
              align="center"
              title="Frequently asked"
              highlight="questions."
              className="mt-5 !text-2xl sm:!text-3xl lg:!text-4xl"
            />
            <p className="mt-3 text-sm text-[var(--muted-foreground)]">
              A few things worth knowing before you get started.
            </p>
          </div>

          <div className="mt-9 space-y-3">
            {FAQS.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-sm font-bold text-[var(--porcelain-bright)] transition-colors hover:text-[var(--foreground)]"
                  >
                    {faq.question}
                    <ChevronDown
                      className={`size-4 shrink-0 text-[var(--muted-foreground)] transition-transform ${
                        isOpen ? "rotate-180 text-[var(--accent)]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[var(--border)] px-5 py-4 text-sm leading-7 text-[var(--muted-foreground)]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-24 rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:px-12">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--background)] text-[var(--accent)]">
            <Clock3 className="size-6" />
          </div>
          <SectionTitle
            as="h2"
            align="center"
            title="Your next practice session"
            highlight="starts here."
            className="mt-5 !text-2xl sm:!text-3xl lg:!text-4xl"
          />
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[var(--muted-foreground)]">
            Build your profile and take the first step toward more confident
            technical interviews.
          </p>
          <Link
            href={ROUTES.register}
            className="group mt-7 inline-flex h-12 items-center gap-2 rounded-xl border border-[var(--accent)]/75 bg-[var(--accent)] px-7 font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--accent-btn)] transition-all duration-200 hover:bg-[#FF7D33] hover:shadow-[0_12px_28px_rgba(255,106,20,0.3)]"
          >
            Get started
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </section>
      </div>
    </div>
  );
}