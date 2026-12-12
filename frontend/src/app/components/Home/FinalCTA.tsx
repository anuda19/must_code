import Link from "next/link";
import {
  ArrowUpRight,
  BotMessageSquare,
  Goal,
  ShieldCheck,
} from "lucide-react";

import { ROUTES } from "@/lib/routes";
import Backdrop from "../ui/Backdrop";
import LinkTag from "../ui/LinkTag";

export default function FinalCTA() {
  return (
    <section
      id="start-interview"
      className="relative overflow-hidden border-[var(--glass-border)] px-5 py-20 text-[var(--foreground)] sm:px-8 lg:px-14 lg:py-28"
    >
      <div className="glass-panel relative mx-auto max-w-[1400px] overflow-hidden rounded-3xl px-6 py-14 sm:px-12 sm:py-20">
        <Backdrop />
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-[var(--accent)]/35 bg-[var(--accent-soft)] text-[var(--accent)]">
            <BotMessageSquare className="size-6" strokeWidth={1.9} />
          </div>

          <p className="eyebrow mt-7">Your next interview starts here</p>

          <h2 className="mt-4 text-3xl font-black uppercase leading-[0.96] tracking-[-0.03em] text-[var(--porcelain-bright)] sm:text-4xl lg:text-5xl">
            Don&apos;t just prepare.
            <br />
            <span className="text-[var(--accent)]">
              Practice like it matters.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
            Build your interview profile, have a real-time conversation with
            your AI interviewer, and discover where you can improve.
          </p>

          {/* <Link
            href={ROUTES.register}
            className="group mt-8 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-[var(--accent)] bg-[var(--accent)] px-7 py-3 text-sm font-extrabold text-[var(--accent-btn)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--kumquat-bright)] active:translate-y-0"
          >
            <span>Build my interview profile</span>
            <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link> */}
          <LinkTag href={ROUTES.register} label="Build my interview profile" className="mt-4" />

          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-[var(--muted-foreground)]">
            <span className="inline-flex items-center gap-1.5">
              <Goal className="size-3.5 text-[var(--accent)]" />
              Start with your goals. Improve with every practice session.
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-[var(--accent)]" />
              Structured AI evaluation after every round
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
