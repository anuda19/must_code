import Link from "next/link";
import { ArrowRight, ArrowUpRight, Code2, Heart } from "lucide-react";

import { ROUTES } from "@/lib/routes";
import Backdrop from "./ui/Backdrop";
import LinkTag from "./ui/LinkTag";

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: ROUTES.pricing },
    ],
  },
  {
    title: "Platform",
    links: [
      { label: "About us", href: ROUTES.about },
      { label: "Interview practice", href: "#practice" },
      { label: "Interview evaluation", href: "#evaluation" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: ROUTES.login },
      { label: "Create account", href: ROUTES.register },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border px-5 text-card-foreground sm:px-8 lg:px-12">
      <Backdrop />
      <div className="relative mx-auto max-w-[1360px]">
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:gap-16 lg:py-20">
          <div className="max-w-sm">
            <Link
              href="/"
              aria-label="X Code home"
              className="group inline-flex items-center gap-3"
            >
              <span className="flex size-11 items-center justify-center rounded-xl border border-border bg-secondary text-primary shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent">
                <Code2 className="size-5" strokeWidth={2.2} />
              </span>

              <span className="text-xl font-extrabold tracking-tight">
                X<span className="text-accent">Code</span>
              </span>
            </Link>

            <p className="mt-6 max-w-[340px] text-sm leading-7 text-muted-foreground">
              Prepare with purpose. Practice with confidence. Build the skills
              and confidence you need to perform better in technical interviews.
            </p>

            <LinkTag href={ROUTES.register} label="Start preparing" className="mt-4" />
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-foreground">
                {group.title}
              </h3>

              <ul className="mt-6 space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-accent"
                    >
                      {link.label}
                      <ArrowRight className="size-3 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-5 border-t border-border py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-medium text-muted-foreground">
            © {new Date().getFullYear()} X Code. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={ROUTES.privacy}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-accent"
            >
              Privacy Policy
            </Link>
            <Link
              href={ROUTES.terms}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-accent"
            >
              Terms of Service
            </Link>
            <Link
              href={ROUTES.about}
              className="text-xs font-medium text-muted-foreground transition-colors hover:text-accent"
            >
              About X Code
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 pb-6 text-[11px] font-medium text-muted-foreground">
          Built for developers, with
          <Heart className="size-3 fill-accent text-accent" />
          by X Code
        </div>
      </div>
    </footer>
  );
}
