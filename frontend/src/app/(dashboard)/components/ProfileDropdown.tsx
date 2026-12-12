"use client";

import { useTransition } from "react";
import { User, Settings, HelpCircle, LogOut } from "lucide-react";
import { logoutAction } from "@/actions/auth/auth";
import { Dropdown } from "@/app/components/ui/Dropdown";
import { ROUTES } from "@/lib/routes";

interface ProfileDropdownProps {
  user: {
    name: string;
    email: string;
  };
}

export default function ProfileDropdown({ user }: ProfileDropdownProps) {
  if (!user) return null;

  const name = user.name || "User";
  const email = user.email || "";

  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(async () => {
      await logoutAction();
      window.location.href = "/login";
    });
  };

  const TriggerButton = (
    <button
      type="button"
      aria-label="Account menu"
      className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--background)] font-mono text-xs font-extrabold tracking-wider text-[var(--porcelain-bright)] shadow-[0_0_0_1px_rgba(255,255,255,0.03)] transition-all duration-200 hover:border-[var(--accent)] hover:shadow-[0_0_20px_rgba(255,106,20,0.25)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/40"
    >
      <span className="relative z-10">{initials}</span>
      <span
        aria-hidden="true"
        className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--surface)] bg-[var(--accent)]"
      />
    </button>
  );

  const HeaderInfo = (
    <div className="flex flex-col gap-1 border-b border-[var(--border)] pb-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm font-bold text-[var(--porcelain-bright)]">
          {name}
        </span>
      </div>
      <span className="truncate font-mono text-xs text-[var(--muted-foreground)]">
        {email}
      </span>
    </div>
  );

  const menuGroups = [
    [
      { label: "Profile", icon: User, href: ROUTES.profile },
      { label: "Settings", icon: Settings, href: ROUTES.settings },
      { label: "FAQ", icon: HelpCircle, href: ROUTES.user_faq },
    ],
    [
      {
        label: isPending ? "Logging out..." : "Log out",
        icon: LogOut,
        onClick: handleLogout,
        destructive: true,
      },
    ],
  ];

  return (
    <Dropdown trigger={TriggerButton} header={HeaderInfo} items={menuGroups} />
  );
}