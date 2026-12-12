"use client";

import * as Label from "@radix-ui/react-label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserRound, Mail, ShieldCheck, AlertCircle } from "lucide-react";

import { Input } from "./ui/TextInput";
import PasswordInput from "./ui/PasswordInput";
import { RegisterInput, registerSchema } from "@/lib/schema/auth";
import { registerAction } from "@/actions/auth/auth";
import { ROUTES } from "@/lib/routes";
import SubmitButton from "./ui/CommonBtn";

export default function RegisterForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const form = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: RegisterInput) => {
    setServerError(null);

    startTransition(async () => {
      try {
        const res = await registerAction(values);

        if (!res.success) {
          setServerError(
            res.error?.message ||
              "We couldn't create your account. Please try again.",
          );
          return;
        }

        router.push(ROUTES.login);
        router.refresh();
      } catch {
        setServerError(
          "Something went wrong. Please check your connection and try again.",
        );
      }
    });
  };

  const inputClassName =
    "h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] pl-11 pr-4 text-sm text-[var(--porcelain-bright)] placeholder:text-[var(--muted-foreground)] transition-colors focus-visible:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/25";

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit(onSubmit)}
      className="w-full max-w-[460px] space-y-5 text-[var(--porcelain-bright)]"
    >
      {serverError && (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-[var(--accent)]/45 bg-[var(--background)] p-3.5 text-sm text-[var(--foreground)]"
        >
          <AlertCircle
            size={19}
            className="mt-0.5 shrink-0 text-[var(--accent)]"
          />
          <p>{serverError}</p>
        </div>
      )}

      {/* Name */}
      <div className="space-y-2">
        <Label.Root
          htmlFor="name"
          className="block font-mono text-xs uppercase tracking-[0.12em] text-[var(--foreground)]/85"
        >
          Full name
        </Label.Root>

        <div className="relative flex items-center">
          <UserRound
            aria-hidden="true"
            size={18}
            className="pointer-events-none absolute left-3.5 z-10 text-[var(--muted-foreground)]"
          />

          <Input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your full name"
            aria-invalid={!!form.formState.errors.name}
            aria-describedby={
              form.formState.errors.name ? "name-error" : undefined
            }
            {...form.register("name")}
            className={`${inputClassName} ${
              form.formState.errors.name
                ? "border-[var(--accent)] focus-visible:border-[var(--accent)]"
                : ""
            }`}
          />
        </div>

        {form.formState.errors.name && (
          <p
            id="name-error"
            className="font-mono text-xs text-[var(--accent)]"
          >
            {form.formState.errors.name.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label.Root
          htmlFor="email"
          className="block font-mono text-xs uppercase tracking-[0.12em] text-[var(--foreground)]/85"
        >
          Email address
        </Label.Root>

        <div className="relative flex items-center">
          <Mail
            aria-hidden="true"
            size={18}
            className="pointer-events-none absolute left-3.5 z-10 text-[var(--muted-foreground)]"
          />

          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!form.formState.errors.email}
            aria-describedby={
              form.formState.errors.email ? "email-error" : undefined
            }
            {...form.register("email")}
            className={`${inputClassName} ${
              form.formState.errors.email
                ? "border-[var(--accent)] focus-visible:border-[var(--accent)]"
                : ""
            }`}
          />
        </div>

        {form.formState.errors.email && (
          <p
            id="email-error"
            className="font-mono text-xs text-[var(--accent)]"
          >
            {form.formState.errors.email.message}
          </p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-2">
        <Label.Root
          htmlFor="password"
          className="block font-mono text-xs uppercase tracking-[0.12em] text-[var(--foreground)]/85"
        >
          Password
        </Label.Root>

        <PasswordInput
          id="password"
          label=""
          autoComplete="new-password"
          {...form.register("password")}
          value={form.watch("password")}
          error={form.formState.errors.password?.message}
        />
      </div>

      <div className="flex items-start gap-2.5 pt-1">
        <ShieldCheck
          size={17}
          className="mt-0.5 shrink-0 text-[var(--accent)]"
        />
        <p className="text-xs leading-5 text-[var(--muted-foreground)]">
          Your account details are handled securely. Choose a strong, unique
          password to help protect your account.
        </p>
      </div>

      <SubmitButton
        isPending={isPending}
        label="Create account"
        pendingLabel="Creating your account..."
      />

      <div className="relative py-2">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-[var(--border)]" />
        </div>
        <div className="relative flex justify-center">
          <span className="bg-[var(--surface)] px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted-foreground)]">
            Already part of the community?
          </span>
        </div>
      </div>

      <p className="text-center text-sm text-[var(--muted-foreground)]">
        Have an account?{" "}
        <Link
          href={ROUTES.login}
          className="font-semibold text-[var(--accent)] transition-colors hover:text-[var(--porcelain-bright)]"
        >
          Login
        </Link>
      </p>
    </form>
  );
}