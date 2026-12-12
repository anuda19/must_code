import {
  Bot,
  ClipboardCheck,
  Code2,
  Mic2,
  Sparkles,
  UserRound,
} from "lucide-react";
import Backdrop from "../ui/Backdrop";

const timelineStages = [
  {
    eyebrow: "Your Interview Context",
    icon: UserRound,
    title: "Build your profile",
    description:
      "Choose your target role, experience level, company focus, and core skills so the AI interviewer understands what you are preparing for.",
    highlights: ["Target role", "Experience tier", "Core skills"],
  },
  {
    eyebrow: "Adaptive Conversation",
    icon: Bot,
    title: "Start an AI interview",
    description:
      "Join a real-time voice conversation, think through technical problems out loud, and respond naturally to follow-up questions.",
    highlights: ["Voice flow", "Follow-up depth", "Live pacing"],
  },
  {
    eyebrow: "Clear Reflection",
    icon: ClipboardCheck,
    title: "Review your evaluation",
    description:
      "Explore structured feedback and session transcripts to see what landed well and where to focus next.",
    highlights: ["Skill breakdown", "Transcript review", "Next focus"],
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-t border-[var(--hud-border)] px-5 py-20 text-[var(--foreground)] sm:px-8 sm:py-24 lg:px-14 lg:py-28"
    >
      <Backdrop />
      <div className="relative mx-auto max-w-[1260px]">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">How XCode Works</p>

          <h2 className="mt-4 text-3xl font-black uppercase leading-[0.98] tracking-[-0.03em] text-[var(--porcelain-bright)] sm:text-4xl lg:text-5xl">
            A calm, focused flow toward{" "}
            <span className="text-[var(--accent)]">readiness.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--muted-foreground)] sm:text-base">
            Move through each stage at your own pace—from setting your direction
            to learning from every conversation.
          </p>
        </div>

        {/* Flowing Timeline */}
        <div className="relative mt-14 md:mt-16">
          {/* Spine */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute bottom-8 left-5 top-8 w-px
              bg-gradient-to-b from-[var(--porcelain)]/35 via-[var(--porcelain)]/20 to-[var(--accent)]/60
              md:left-1/2 md:-translate-x-1/2
            "
          />

          <div className="space-y-10 md:space-y-14">
            {timelineStages.map((stage, index) => {
              const Icon = stage.icon;
              const isRight = index % 2 === 1;

              return (
                <div
                  key={stage.title}
                  className="relative grid items-center gap-6 md:grid-cols-2 md:gap-12"
                >
                  {/* Timeline Node */}
                  <div
                    aria-hidden="true"
                    className={`
                      absolute left-5 top-8 z-10 flex size-4 -translate-x-1/2
                      items-center justify-center rounded-full border
                      bg-[var(--background)] md:left-1/2 md:top-1/2 md:-translate-y-1/2 border-[var(--accent)]
                    `}
                  >
                    <span
                      className={`size-1.5 rounded-full bg-[var(--accent)]`}
                    />
                  </div>

                  {/* Rounded Timeline Card */}
                  <div
                    className={`pl-12 md:pl-0 ${
                      isRight ? "md:col-start-2" : "md:col-start-1"
                    }`}
                  >
                    <article className="surface-hover hud-card group relative rounded-3xl p-6 sm:p-8">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`flex size-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent)]/40 bg-[var(--hud-accent-soft)] text-[var(--accent)]`}
                        >
                          <Icon className="size-5" strokeWidth={1.9} />
                        </div>

                        <div>
                          <p
                            className={`mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]`}
                          >
                            {stage.eyebrow}
                          </p>
                          <h3 className="mt-1 text-xl font-extrabold tracking-tight text-[var(--porcelain-bright)]">
                            {stage.title}
                          </h3>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-7 text-[var(--muted-foreground)]">
                        {stage.description}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--hud-border)] pt-4">
                        {stage.highlights.map((item) => (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hud-border)] bg-[var(--secondary)] px-3 py-1 text-[11px] font-medium text-[var(--porcelain)]/90"
                          >
                            <Code2 className={`size-3 text-[var(--accent)]`} />
                            {item}
                          </span>
                        ))}
                      </div>
                    </article>
                  </div>

                  {/* Companion Note on Opposite Side */}
                  <div
                    className={`hidden md:flex ${
                      isRight
                        ? "md:col-start-1 md:row-start-1 md:justify-end md:pr-6"
                        : "md:col-start-2 md:justify-start md:pl-6"
                    }`}
                  >
                    <div className="hud-card max-w-xs rounded-2xl px-5 py-4">
                      <p className="mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">
                        {index === 0 && "DIRECTION"}
                        {index === 1 && "CONVERSATION"}
                        {index === 2 && "PROGRESSION"}
                      </p>
                      <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[var(--porcelain-bright)]">
                        {index === 0 &&
                          "Focused preparation starts with knowing what role and skills matter most."}
                        {index === 1 &&
                          "Practicing aloud helps you organize thoughts before the real interview."}
                        {index === 2 &&
                          "Every session gives you clearer footing for the next one."}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
