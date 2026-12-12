"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  ChevronLeft,
  ChevronRight,
  Mic,
  Code2,
  Menu,
  FileSearch,
  BookOpen,
  BriefcaseBusiness,
  MessageSquareText,
  Sparkles,
} from "lucide-react";

import { LogoutButton } from "@/app/components/ui/LogoutButton";
import { ROUTES } from "@/lib/routes";
import Brand from "@/app/components/ui/Brand";

const NAV_ITEMS = [
  {
    icon: LayoutDashboard,
    label: "Dashboard",
    href: ROUTES.dashboard,
  },
  {
    icon: Mic,
    label: "Mock Interviews",
    href: ROUTES.mock_interview.base_url,
    badge: "LIVE",
  },
  {
    icon: Code2,
    label: "Technical Assessments",
    href: ROUTES.technical_assesment,
  },
  {
    icon: FileSearch,
    label: "Resume & ATS Checker",
    href: "#",
  },
  {
    icon: BookOpen,
    label: "Preparation",
    href: "#",
  },
  {
    icon: BriefcaseBusiness,
    label: "Job Opportunities",
    href: "#",
  },
  {
    icon: Users,
    label: "Community",
    href: "#",
  },
  {
    icon: MessageSquareText,
    label: "Interview Experiences",
    href: "#",
  },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Toggle */}
      {!isMobileOpen && (
        <button
          type="button"
          onClick={() => setIsMobileOpen((prev) => !prev)}
          className="fixed left-3 top-3.5 z-50 flex size-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 text-[var(--porcelain-bright)] shadow-[0_10px_25px_rgba(0,0,0,0.6)] backdrop-blur-md transition-all hover:border-[var(--accent)] hover:text-[var(--accent)] md:hidden"
          aria-label="Open sidebar"
          aria-expanded={isMobileOpen}
        >
          <Menu size={18} />
        </button>
      )}

      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-xs md:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-full shrink-0 flex-col justify-between overflow-visible border-r border-[var(--border)] bg-[var(--surface)]/95 p-4 text-[var(--porcelain-bright)] shadow-[12px_0_40px_rgba(0,0,0,0.65)] backdrop-blur-xl transition-transform duration-250 md:relative md:z-20 md:translate-x-0 md:transition-[width] ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${isCollapsed ? "md:w-20" : "md:w-64"} w-64`}
        style={{
          transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
        }}
      >
        {/* Desktop Collapse Toggle */}
        <button
          type="button"
          onClick={() => setIsCollapsed((prev) => !prev)}
          className="absolute -right-3.5 top-5 z-30 hidden h-7 w-7 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] text-[var(--muted-foreground)] shadow-[0_4px_14px_rgba(0,0,0,0.7)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)] md:flex"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!isCollapsed}
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        <div className="min-w-0">
          {/* Brand */}
          <div className="mb-6 flex h-14 items-center gap-3 overflow-hidden border-b border-[var(--border)]/70 pb-3">
            {/* <Link
              href={ROUTES.dashboard}
              aria-label="X Code home"
              onClick={() => setIsMobileOpen(false)}
              className="group flex shrink-0 items-center gap-2.5 outline-none"
            >
              <div className="relative flex size-10 items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[var(--background)] text-[var(--accent)] shadow-[0_0_20px_rgba(255,106,20,0.14)] transition-all duration-200 group-hover:border-[var(--accent)] group-hover:shadow-[0_0_24px_rgba(255,106,20,0.3)]">
                <Code2
                  className="size-5 transition-transform duration-200 group-hover:scale-105"
                  strokeWidth={2.5}
                />
              </div>

              <span
                className={`overflow-hidden whitespace-nowrap text-[22px] font-bold tracking-[-0.04em] text-[var(--porcelain-bright)] transition-[opacity,max-width] duration-200 ${
                  isCollapsed ? "max-w-0 opacity-0" : "max-w-40 opacity-100"
                }`}
              >
                X<span className="text-[var(--accent)]">Code</span>
              </span>
            </Link> */}
            <Brand href={ROUTES.dashboard} />
          </div>

          {/* Navigation */}
          <nav className="space-y-1.5">
            {NAV_ITEMS.map((item, i) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" &&
                  item.href !== "#" &&
                  pathname.startsWith(`${item.href}/`));

              const Icon = item.icon;

              return (
                <Link
                  key={`sidebar-item-${item.label}-${item.href}-${i}`}
                  href={item.href}
                  title={isCollapsed ? item.label : undefined}
                  aria-label={isCollapsed ? item.label : undefined}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMobileOpen(false)}
                  className={`group relative flex h-11 w-full items-center overflow-hidden rounded-xl border px-3 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "border-[var(--accent)]/45 bg-[var(--accent)] text-[var(--porcelain-bright)] shadow-[inset_0_0_16px_rgba(255,106,20,0.08)]"
                      : "border-transparent text-[var(--muted-foreground)] hover:border-[var(--border)] hover:bg-[var(--background)]/75 hover:text-[var(--porcelain-bright)]"
                  }`}
                >
                  <Icon
                    size={19}
                    className={`min-w-5 shrink-0 transition-colors duration-200 ${
                      isActive
                        ? "text-[var(--foreground)]"
                        : "text-[var(--accent)] group-hover:text-[var(--accent)]"
                    }`}
                  />

                  <span
                    aria-hidden={isCollapsed}
                    className={`ml-3 flex flex-1 items-center justify-between overflow-hidden whitespace-nowrap transition-[opacity,max-width] duration-200 ${
                      isCollapsed ? "max-w-0 opacity-0" : "max-w-48 opacity-100"
                    }`}
                  >
                    <span className="truncate">{item.label}</span>
                  </span>

                  {isActive && (
                    <span className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-[var(--accent)] shadow-[0_0_12px_rgba(255,106,20,0.8)]" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom AI Status + Logout */}
        <div className="min-w-0 space-y-3 border-t border-[var(--border)] pt-4">
          <div className="flex min-h-10 min-w-0 items-center justify-center">
            <LogoutButton isCollapsed={isCollapsed} />
          </div>
        </div>
      </aside>
    </>
  );
}
