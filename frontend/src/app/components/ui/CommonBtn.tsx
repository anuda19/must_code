"use client";

import React from "react";
import { ArrowRight, Loader2 } from "lucide-react";
import { Button } from "@base-ui/react";

export type SubmitButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  isPending?: boolean;
  label: string;
  pendingLabel: string;
  icon?: React.ReactNode;
};

export function SubmitButton({
  isPending = false,
  label,
  pendingLabel,
  icon,
  disabled,
  className = "",
  ...props
}: SubmitButtonProps) {
  return (
    <Button
      type="submit"
      disabled={isPending || disabled}
      className={`group inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--primary)] px-6 text-xs font-extrabold uppercase tracking-[0.12em] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--porcelain-bright)] ${className}`}
      {...props}
    >
      {isPending ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          {pendingLabel}
        </>
      ) : (
        <>
          {label}
          {icon ?? (
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          )}
        </>
      )}
    </Button>
  );
}

export default SubmitButton;