import type { Metadata } from "next";
import Navbar from "@/app/components/Navigation";
import RegisterForm from "@/app/components/RegisterForm";
import { getAuthStatus } from "@/lib/get-auth-status";
import SectionTitle from "@/app/components/ui/Title";
import Backdrop from "@/app/components/ui/Backdrop";

export const metadata: Metadata = {
  title: "Create Your Account | Xcode Technologies",
  description: "Join Xcode Technologies and start building your future.",
};

export default async function RegisterPage() {
  const { isAuthenticated } = await getAuthStatus();

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-transparent text-[var(--porcelain-bright)]">
      <Navbar isLoggedIn={isAuthenticated} />
      <Backdrop />

      <section className="relative mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-8 px-5 py-7 sm:px-8 lg:min-h-0 lg:grid-cols-[1fr_0.88fr] lg:gap-12 lg:px-12 lg:py-5 xl:gap-20">
        {/* Left: Compact hero */}
        <div className="flex flex-col justify-center lg:min-w-0">
          <div className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--foreground)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            YOUR NEXT CHAPTER STARTS HERE
          </div>

          <SectionTitle
            as="h1"
            title="Turn your ideas into"
            highlight="something extraordinary."
            className="max-w-2xl"
          />

          <p className="mt-5 max-w-lg text-sm leading-6 text-[var(--muted-foreground)] sm:text-base sm:leading-7">
            Join Xcode Technologies to explore new possibilities, build
            meaningful projects, and take your development journey further.
          </p>

          {/* Code preview card */}
          <div className="relative mt-6 hidden overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-[0_18px_45px_rgba(0,0,0,0.65)] sm:block lg:mt-8">
            <div className="relative flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--foreground)]/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--foreground)]/15" />
              </div>
              <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                your-future.ts
              </span>
            </div>

            <div className="relative space-y-1 px-5 py-4 font-mono text-xs leading-5 sm:text-sm sm:leading-6">
              <p>
                <span className="text-[var(--accent)]">const</span>{" "}
                <span className="text-[var(--foreground)]">future</span>{" "}
                <span className="text-[var(--muted-foreground)]">=</span>{" "}
                <span className="text-[var(--porcelain-bright)]">{"{"}</span>
              </p>
              <p className="pl-5">
                <span className="text-[var(--foreground)]/85">curiosity: </span>
                <span className="text-[var(--foreground)]">
                  &quot;limitless&quot;
                </span>
                ,
              </p>
              <p className="pl-5">
                <span className="text-[var(--foreground)]/85">learning: </span>
                <span className="text-[var(--foreground)]">
                  &quot;continuous&quot;
                </span>
                ,
              </p>
              <p className="pl-5">
                <span className="text-[var(--foreground)]/85">
                  possibilities:{" "}
                </span>
                <span className="text-[var(--foreground)]">
                  &quot;infinite&quot;
                </span>
                ,
              </p>
              <p className="text-[var(--porcelain-bright)]">{"}"}</p>
              <p className="pt-1 text-[var(--muted-foreground)]">
                // Your next chapter starts here.
              </p>
            </div>
          </div>

          <p className="mt-5 hidden font-mono text-[10px] tracking-[0.18em] text-[var(--muted-foreground)] sm:block">
            BUILT FOR CURIOSITY · DESIGNED FOR WHAT&apos;S NEXT
          </p>
        </div>

        {/* Right: Compact registration card */}
        <div className="relative mx-auto w-full max-w-[470px] lg:ml-auto lg:min-w-0">
          <div className="relative rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:p-7 lg:p-7 xl:p-8">
            <div className="mb-5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                GET STARTED FOR FREE
              </p>

              <SectionTitle
                as="h2"
                title="Create your"
                highlight="account."
                className="mt-1 !text-2xl sm:!text-[28px] lg:!text-[32px]"
              />

              <p className="mt-2 text-sm leading-5 text-[var(--muted-foreground)]">
                Your next big idea starts with one step.
              </p>
            </div>

            <RegisterForm />
          </div>
        </div>
      </section>
    </main>
  );
}
