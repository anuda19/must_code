import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type LinkTagProps = {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
  icon?: React.ReactNode;
  className?: string;
};

const LinkTag = ({
  href,
  label,
  variant = "primary",
  icon,
  className = "",
}: LinkTagProps) => {
  const styles =
    variant === "primary"
      ? "border-[var(--accent)]/75 bg-[var(--primary)] font-extrabold text-[var(--accent-btn)] hover:bg-[#FF7D33] hover:shadow-[0_12px_28px_rgba(255,106,20,0.3)]"
      : "border-[var(--border)] bg-[var(--surface)] font-bold text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--porcelain-bright)]";

  return (
    <Link
      href={href}
      className={`group inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-6 font-mono text-xs uppercase tracking-[0.14em] transition-all duration-200 ${styles} ${className}`}
    >
      <span>{label}</span>
      {icon ?? (
        <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </Link>
  );
};

export default LinkTag;