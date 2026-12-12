"use client";

import { useState, useTransition } from "react";
import * as Label from "@radix-ui/react-label";
import Link from "next/link";
import { ArrowLeft, Mail, MailCheck } from "lucide-react";

import { requestResetSchema } from "@/lib/schema/auth";
import { requestPasswordResetAction } from "@/actions/auth/forgot-password";
import SubmitButton from "./ui/CommonBtn";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setError(null);
    setSuccessMessage(null);

    const validation = requestResetSchema.safeParse({ email });

    if (!validation.success) {
      setError(
        validation.error.issues[0]?.message || "Invalid email address"
      );
      return;
    }

    startTransition(async () => {
      try {
        const result = await requestPasswordResetAction(
          validation.data.email
        );

        if (result.success) {
          setSuccessMessage(
            result.message ||
              "If an account exists for this email, a password reset link has been sent."
          );
        } else {
          setError(
            result.error || "Unable to send reset link. Please try again."
          );
        }
      } catch {
        setError("An unexpected error occurred. Please try again later.");
      }
    });
  };

  return (
    <div className="text-[var(--porcelain-bright)]">
      {successMessage ? (
        <div className="space-y-5">
          <div className="flex flex-col items-center rounded-2xl border border-[var(--border)] px-5 py-7 text-center">
            <div className="mb-4 flex size-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <MailCheck className="size-7 text-[var(--accent)]" />
            </div>

            <h3 className="text-lg font-semibold text-[var(--porcelain-bright)]">
              Check your inbox
            </h3>

            <p className="mt-2 break-all font-mono text-sm font-medium text-[var(--foreground)]">
              {email}
            </p>

            <p className="mt-3 text-sm leading-6 text-[var(--muted-foreground)]">
              {successMessage}
            </p>
          </div>

          <Link
            href="/login"
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--background)] font-mono text-xs uppercase tracking-[0.12em] text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--porcelain-bright)]"
          >
            <ArrowLeft className="size-4" />
            Back to sign in
          </Link>

          <p className="text-center font-mono text-xs text-[var(--muted-foreground)]">
            Didn&apos;t receive the email? Check your spam folder.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-[var(--accent)]/45 bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)]"
            >
              {error}
            </div>
          )}

          {/* Email */}
          <div className="space-y-2">
            <Label.Root
              htmlFor="email"
              className="block font-mono text-xs uppercase tracking-[0.12em] text-[var(--foreground)]/85"
            >
              Email address
            </Label.Root>

            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 size-[17px] -translate-y-1/2 text-[var(--muted-foreground)]" />

              <input
                type="email"
                id="email"
                name="email"
                placeholder="name@example.com"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3 pl-10 pr-4 text-sm text-[var(--porcelain-bright)] placeholder:text-[var(--muted-foreground)] transition-all focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25"
              />
            </div>
          </div>

          {/* Submit */}
          <SubmitButton
            isPending={isPending}
            disabled={!email.trim()}
            label="Send reset link"
            pendingLabel="Sending reset link..."
            className="h-11"
          />

          {/* Back */}
          <div className="border-t border-[var(--border)] pt-5">
            <Link
              href="/login"
              className="flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--muted-foreground)] transition-colors hover:text-[var(--porcelain-bright)]"
            >
              <ArrowLeft className="size-4" />
              Back to sign in
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}