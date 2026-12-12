"use client";

import * as Label from "@radix-ui/react-label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Input } from "./ui/TextInput";
import Button from "./ui/Button";
import {
  Loader2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";

import { loginSchema } from "@/lib/schema/auth";
import { loginAction } from "@/actions/auth/auth";
import { ROUTES } from "@/lib/routes";
import SubmitButton from "./ui/CommonBtn";

export default function LoginForm() {
  const router = useRouter();

  const [fields, setFields] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsPending(true);
    setError(null);

    const validation = loginSchema.safeParse(fields);

    if (!validation.success) {
      setError(validation.error.issues[0]?.message || "Invalid input");
      setIsPending(false);
      return;
    }

    try {
      const formData = new FormData();

      formData.append("email", fields.email);
      formData.append("password", fields.password);

      const res = await loginAction(formData);

      if (!res.success) {
        setError(res.error?.message || "Invalid email or password");
        setIsPending(false);
        return;
      }
      router.push(ROUTES.dashboard);
      router.refresh();
    } catch {
      setError("An unexpected error occurred. Please try again later.");
      setIsPending(false);
    }
  };

  return (
    <div className="w-full max-w-[460px] text-[#F5F1E9]">
      {/* Error */}
      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-3 rounded-xl border border-[#FF6A14]/45 bg-[#070B0A] p-3.5 text-sm text-[#ECE7DD]"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-[#FF6A14]" />
          <p>{error}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Email */}
        <div className="space-y-2">
          <Label.Root
            htmlFor="email"
            className="block font-mono text-xs uppercase tracking-[0.12em] text-[#ECE7DD]/85"
          >
            Email address
          </Label.Root>

          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-[18px] -translate-y-1/2 text-[#ECE7DD]/45" />

            <Input
              type="email"
              id="email"
              name="email"
              placeholder="name@example.com"
              required
              autoComplete="email"
              value={fields.email}
              onChange={(e) => {
                setFields({ ...fields, email: e.target.value });
                if (error) setError(null);
              }}
              className="w-full rounded-xl border border-white/15 bg-[#070B0A] py-3 pl-11 pr-4 text-sm text-[#F5F1E9] placeholder:text-[#ECE7DD]/35 transition-all focus:border-[#FF6A14] focus:outline-none focus:ring-2 focus:ring-[#FF6A14]/25"
            />
          </div>
        </div>

        {/* Password */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label.Root
              htmlFor="password"
              className="font-mono text-xs uppercase tracking-[0.12em] text-[#ECE7DD]/85"
            >
              Password
            </Label.Root>

            <Link
              href="/forgot-password"
              className="font-mono text-xs text-[#FF6A14] transition-colors hover:text-[#F5F1E9]"
            >
              Forgot password?
            </Link>
          </div>

          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-3.5 top-1/2 z-10 size-[18px] -translate-y-1/2 text-[#ECE7DD]/45" />

            <Input
              type={showPassword ? "text" : "password"}
              id="password"
              name="password"
              placeholder="Enter your password"
              required
              autoComplete="current-password"
              value={fields.password}
              onChange={(e) => {
                setFields({ ...fields, password: e.target.value });
                if (error) setError(null);
              }}
              className="w-full rounded-xl border border-white/15 bg-[#070B0A] py-3 pl-11 pr-12 text-sm text-[#F5F1E9] placeholder:text-[#ECE7DD]/35 transition-all focus:border-[#FF6A14] focus:outline-none focus:ring-2 focus:ring-[#FF6A14]/25"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#ECE7DD]/50 transition-colors hover:text-[#FF6A14]"
            >
              {showPassword ? (
                <EyeOff className="size-[18px]" />
              ) : (
                <Eye className="size-[18px]" />
              )}
            </button>
          </div>
        </div>

        {/* Remember me */}
        <div className="flex items-center justify-between pt-1">
          <label
            htmlFor="remember"
            className="group flex cursor-pointer items-center gap-2.5"
          >
            <input
              type="checkbox"
              id="remember"
              name="remember"
              className="size-4 cursor-pointer rounded border-white/20 bg-[#070B0A] accent-[#FF6A14] focus:ring-[#FF6A14] focus:ring-offset-0"
            />

            <span className="text-xs text-[#ECE7DD]/70 transition-colors group-hover:text-[#F5F1E9] sm:text-sm">
              Remember me
            </span>
          </label>
        </div>

        <SubmitButton
          isPending={isPending}
          label="Log in to your account"
          pendingLabel="logging in..."
        />
      </form>

      {/* Register */}
      <div className="mt-7 border-t border-white/10 pt-6">
        <p className="text-center text-sm text-[#ECE7DD]/70">
          Don&apos;t have an account?{" "}
          <Link
            href={ROUTES.register}
            className="font-semibold text-[#FF6A14] transition-colors hover:text-[#F5F1E9]"
          >
            Create an account
          </Link>
        </p>
      </div>

      {/* Security note */}
      <div className="mt-6 flex items-center justify-center gap-2 font-mono text-[11px] text-[#ECE7DD]/55">
        <ShieldCheck className="size-4 text-[#FF6A14]" />
        Secure authentication. Your data stays protected.
      </div>
    </div>
  );
}
