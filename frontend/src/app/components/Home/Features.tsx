import {
  AudioLines,
  BrainCircuit,
  ChartNoAxesCombined,
  ClipboardList,
  Target,
  UserRound,
} from "lucide-react";
import Backdrop from "../ui/Backdrop";

const features = [
  {
    icon: UserRound,
    title: "Profile-driven preparation",
    description:
      "Shape sessions around your target role, experience level, stack, and company focus so every question feels relevant.",
    accent: false,
  },
  {
    icon: BrainCircuit,
    title: "AI technical interviews",
    description:
      "Practice with an adaptive interviewer that asks deeper follow-ups and challenges your engineering decisions.",
    accent: true,
  },
  {
    icon: AudioLines,
    title: "Real-time voice practice",
    description:
      "Explain architecture and trade-offs out loud with natural pacing to build confidence for live conversations.",
    accent: false,
  },
  {
    icon: ClipboardList,
    title: "Interview transcripts",
    description:
      "Revisit full session conversations to see where your explanations clicked and where they lost clarity.",
    accent: false,
  },
  {
    icon: ChartNoAxesCombined,
    title: "AI-powered evaluations",
    description:
      "Review clear assessments across technical accuracy, problem-solving, communication, and depth.",
    accent: true,
  },
  {
    icon: Target,
    title: "Focused improvement",
    description:
      "Turn insights from past sessions into targeted practice instead of memorizing disconnected lists.",
    accent: false,
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden border-[var(--hud-border)] px-5 py-20 text-[var(--foreground)] sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <Backdrop />
      <div className="relative mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="flex flex-col gap-6 border-[var(--hud-border)] pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Capabilities</p>
            <h2 className="mt-3 text-3xl font-black uppercase leading-[0.98] tracking-[-0.03em] text-[var(--porcelain-bright)] sm:text-4xl lg:text-5xl">
              Your interview prep,
              <br />
              connected in{" "}
              <span className="text-[var(--accent)]">one place.</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
            From tailoring your profile to reviewing post-session feedback,
            every part of your preparation works together seamlessly.
          </p>
        </div>

        {/* Rounded Feature Cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.title}
                className="surface-hover hud-card group relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`flex size-12 items-center justify-center rounded-2xl border transition-colors border-[var(--accent)]/35 bg-[var(--hud-accent-soft)] text-[var(--accent)]`}
                    >
                      <Icon className="size-5" strokeWidth={1.9} />
                    </div>

                    <span
                      className={`size-2 rounded-full bg-[var(--accent)]`}
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-extrabold tracking-tight text-[var(--porcelain-bright)]">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[var(--muted-foreground)]">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 h-px w-full bg-gradient-to-r from-[var(--porcelain)]/20 via-[var(--porcelain)]/8 to-transparent" />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
