"use client";

import Link from "next/link";
import { Bell, Loader2, User2, Code2, Sparkles } from "lucide-react";
import ProfileDropdown from "./ProfileDropdown";
import { CurrentUser, UserProfileData } from "@/types/user-profile-types";

interface TopBarProps {
  profile: CurrentUser | null;
}

export default function Topbar({ profile }: TopBarProps) {
  return (
    <header className="relative z-10 flex h-16 w-full items-center justify-between border-b border-[var(--border)] bg-[var(--surface)]/90 px-4 pl-14 shadow-[0_10px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:px-6 md:pl-6">
      <div className="relative flex min-w-0 items-center gap-3">
        <div className="flex items-center gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--background)]/85 px-3 py-1.5 text-sm font-medium text-[var(--porcelain-bright)]">
          <span className="flex size-6 items-center justify-center rounded-lg border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-[var(--accent)]">
            <User2 size={13} />
          </span>
          <span className="truncate font-mono text-xs tracking-wide text-[var(--foreground)]">
            {profile?.name ? `Hi, ${profile.name}` : "Workspace"}
          </span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="relative flex items-center gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)]/85 text-[var(--muted-foreground)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--porcelain-bright)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
        >
          <Bell size={17} />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_8px_rgba(255,106,20,0.9)] ring-2 ring-[var(--background)]" />
        </button>

        {profile && profile.name && profile.email ? (
          <ProfileDropdown
            user={{ name: profile.name, email: profile.email }}
          />
        ) : (
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)]">
            <Loader2 className="h-4 w-4 animate-spin text-[var(--accent)]" />
          </div>
        )}
      </div>
    </header>
  );
}
