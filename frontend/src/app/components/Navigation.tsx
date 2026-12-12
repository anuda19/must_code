"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import {
  ArrowUpRight,
  Bot,
  BookOpen,
  ChevronDown,
  Code2,
  Menu,
  Trophy,
  Video,
  X,
} from "lucide-react";

import { ROUTES } from "@/lib/routes";
import LinkTag from "./ui/LinkTag";
import Brand from "./ui/Brand";

const FEATURE_ITEMS = [
  {
    title: "Mock Interview",
    description: "Simulate real-world technical interviews with AI feedback.",
    href: ROUTES.register,
    icon: Video,
    status: "Ready",
  },
  {
    title: "AI Tech Assistant",
    description: "Ask questions, debug code, and get technical help.",
    href: "/assistant",
    icon: Bot,
    status: "Soon",
  },
  {
    title: "Practice & Challenges",
    description: "Solve coding problems and algorithm challenges.",
    href: "/practice",
    icon: Trophy,
    status: "Soon",
  },
  {
    title: "Interactive Courses",
    description: "Structured paths for frontend, backend, and system design.",
    href: "/courses",
    icon: BookOpen,
    status: "Soon",
  },
];

interface NavbarProps {
  isLoggedIn: boolean;
}

const MAIN_NAV_ITEMS = [
  { href: ROUTES.pricing, label: "Pricing" },
  { href: ROUTES.about, label: "About" },
];

export default function Navbar({ isLoggedIn }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--glass-border)] bg-[var(--glass-surface)] text-[var(--foreground)] backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-14">
        <Brand />
        <NavigationMenu.Root className="relative hidden md:flex">
          <NavigationMenu.List className="flex items-center gap-1.5">
            <NavigationMenu.Item>
              <NavigationMenu.Trigger
                className="
                  group inline-flex h-10 items-center gap-2 rounded-xl
                  border border-transparent px-3.5 text-[13px] font-semibold
                  text-[var(--muted-foreground)] transition-all duration-200
                  hover:border-[var(--glass-border)] hover:bg-[var(--glass-elevated)] hover:text-[var(--foreground)]
                  data-[state=open]:border-[var(--glass-border)] data-[state=open]:bg-[var(--glass-elevated)]
                  data-[state=open]:text-[var(--porcelain-bright)]
                "
              >
                <Bot className="size-4 text-[var(--accent)]" />
                <span>Features</span>
                <ChevronDown className="size-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180" />
              </NavigationMenu.Trigger>

              <NavigationMenu.Content
                className="
                  glass-panel absolute left-0 top-full mt-3 w-[380px] overflow-hidden
                  rounded-2xl p-2.5 text-[var(--popover-foreground)]
                  animate-in fade-in slide-in-from-top-2 duration-200
                "
              >
                <div className="mb-2 flex items-center justify-between rounded-xl bg-[var(--secondary)]/80 px-3.5 py-2.5">
                  <div>
                    <p className="text-xs font-bold text-[var(--porcelain-bright)]">
                      Explore features
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--muted-foreground)]">
                      Your technical interview workspace.
                    </p>
                  </div>
                  <Bot className="size-5 text-[var(--accent)]" />
                </div>

                <div className="flex flex-col gap-1">
                  {FEATURE_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const isUpcoming = item.status === "Soon";

                    return (
                      <Link
                        key={item.title}
                        href={isUpcoming ? "#" : item.href}
                        aria-disabled={isUpcoming}
                        onClick={(event) => {
                          if (isUpcoming) event.preventDefault();
                        }}
                        className={`
                          group flex items-start gap-3 rounded-xl border
                          border-transparent p-3 transition-all duration-200
                          ${
                            isUpcoming
                              ? "cursor-not-allowed opacity-50"
                              : "hover:border-[var(--glass-border)] hover:bg-[var(--glass-elevated)]"
                          }
                        `}
                      >
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--card)] text-[var(--accent)]">
                          <Icon className="size-[18px]" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="flex items-center justify-between gap-2">
                            <span className="text-[13px] font-bold text-[var(--foreground)]">
                              {item.title}
                            </span>
                            <span
                              className={`mono shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-bold ${
                                item.status === "Ready"
                                  ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]"
                                  : "border-[var(--glass-border)] bg-[var(--muted)] text-[var(--muted-foreground)]"
                              }`}
                            >
                              {item.status}
                            </span>
                          </span>
                          <span className="mt-1 block text-[11px] leading-relaxed text-[var(--muted-foreground)]">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </NavigationMenu.Content>
            </NavigationMenu.Item>

            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;

              return (
                <NavigationMenu.Item key={item.href}>
                  <NavigationMenu.Link asChild>
                    <Link
                      href={item.href}
                      className={`
                        inline-flex h-10 items-center rounded-xl border
                        px-3.5 text-[13px] font-semibold transition-all duration-200
                        ${
                          isActive
                            ? "border-[var(--glass-border)] bg-[var(--glass-elevated)] text-[var(--porcelain-bright)]"
                            : "border-transparent text-[var(--muted-foreground)] hover:border-[var(--glass-border)] hover:bg-[var(--glass-elevated)] hover:text-[var(--foreground)]"
                        }
                      `}
                    >
                      {item.label}
                    </Link>
                  </NavigationMenu.Link>
                </NavigationMenu.Item>
              );
            })}
          </NavigationMenu.List>
        </NavigationMenu.Root>

        <div className="flex shrink-0 items-center gap-2.5">
          {!isLoggedIn && (
            <Link
              href={ROUTES.login}
              className="hidden rounded-xl border border-transparent px-3.5 py-2 text-[13px] font-semibold text-[var(--muted-foreground)] transition-colors hover:border-[var(--glass-border)] hover:bg-[var(--glass-elevated)] hover:text-[var(--foreground)] sm:inline-flex"
            >
              Log in
            </Link>
          )}

          <LinkTag
            href={isLoggedIn ? ROUTES.dashboard : ROUTES.register}
            label={isLoggedIn ? "Go to App" : "Get Started"}
          />

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="glass-panel ml-1 flex size-10 items-center justify-center rounded-xl text-[var(--muted-foreground)] transition-all hover:text-[var(--foreground)] active:scale-95 md:hidden"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-t border-[var(--glass-border)] bg-[var(--background)]/95 px-4 py-5 backdrop-blur-xl md:hidden sm:px-8">
          <div className="mb-3 px-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted-foreground)]">
            Explore features
          </div>

          <div className="grid gap-2">
            {FEATURE_ITEMS.map((item) => {
              const Icon = item.icon;
              const isUpcoming = item.status === "Soon";

              return (
                <Link
                  key={item.title}
                  href={isUpcoming ? "#" : item.href}
                  aria-disabled={isUpcoming}
                  onClick={(event) => {
                    if (isUpcoming) {
                      event.preventDefault();
                    } else {
                      setMobileMenuOpen(false);
                    }
                  }}
                  className={`glass-panel flex items-center justify-between gap-3 rounded-2xl p-3 transition-all duration-200 ${
                    isUpcoming
                      ? "cursor-not-allowed opacity-50"
                      : "hover:border-[var(--glass-highlight)] active:scale-[0.99]"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--card)] text-[var(--accent)]">
                      <Icon className="size-4" />
                    </span>
                    <span className="truncate text-[13px] font-bold text-[var(--foreground)]">
                      {item.title}
                    </span>
                  </span>

                  <span
                    className={`mono shrink-0 rounded-full border px-2 py-1 text-[9px] font-bold ${
                      item.status === "Ready"
                        ? "border-[var(--accent)]/40 bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--glass-border)] bg-[var(--muted)] text-[var(--muted-foreground)]"
                    }`}
                  >
                    {item.status}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="my-5 h-px bg-[var(--border)]" />

          <div className="grid grid-cols-2 gap-2">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-xl border px-3 py-2.5 text-center text-[13px] font-semibold transition-colors ${
                    isActive
                      ? "border-[var(--glass-border)] bg-[var(--glass-elevated)] text-[var(--porcelain-bright)]"
                      : "glass-panel text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <Link
            href={isLoggedIn ? ROUTES.dashboard : ROUTES.login}
            onClick={() => setMobileMenuOpen(false)}
            className="glass-panel mt-3 flex items-center justify-center gap-2 rounded-xl py-3 text-[13px] font-bold text-[var(--foreground)]"
          >
            {isLoggedIn ? "Dashboard" : "Log in"}
            <ArrowUpRight className="size-3.5 text-[var(--accent)]" />
          </Link>
        </div>
      )}
    </header>
  );
}
