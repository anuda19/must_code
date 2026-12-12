"use client";

import { useState } from "react";
import {
  Bell,
  Mic,
  Shield,
  Save,
  LoaderCircle,
  Settings,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SettingsCard } from "./_components/SettingCard";
import BackButton from "@/app/components/ui/BackButton";

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const [settings, setSettings] = useState({
    aiVoiceSpeed: "1.0",
    aiInterviewerPersona: "professional",
    realtimeAudio: true,
    emailNotifications: true,
    interviewReminders: true,
    autoRecordSessions: true,
  });

  const handleToggle = (key: keyof typeof settings) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSuccessMessage(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSuccessMessage("Settings updated successfully!");
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const toggleClass = (checked: boolean) =>
    `relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border border-[var(--glass-border)] transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[var(--ring)] focus:ring-offset-2 focus:ring-offset-[var(--background)] ${
      checked ? "bg-[var(--primary)] border-[var(--primary)]" : "bg-[var(--secondary)]"
    }`;

  const thumbClass = (checked: boolean) =>
    `pointer-events-none inline-block size-5 transform rounded-full shadow-md ring-0 transition duration-200 ease-in-out ${
      checked
        ? "translate-x-5 bg-[var(--primary-foreground)]"
        : "translate-x-0 bg-[var(--porcelain)]"
    }`;

  return (
    /* 60% — Primary Canvas */
    <main className="relative min-h-screen w-full overflow-hidden bg-[var(--background)] px-4 py-8 text-[var(--foreground)] antialiased sm:px-8 sm:py-10">
      {/* Ambient Glows */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[var(--accent-glow)] blur-[140px]" />
      <div className="pointer-events-none absolute -right-40 top-[35%] h-[450px] w-[450px] rounded-full bg-[var(--mallard-glow)] blur-[140px]" />

      <div className="relative mx-auto max-w-4xl space-y-8">
        <header className="flex flex-col gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center sm:justify-between">
          {/* 10% — Kumquat Accent Eyebrow */}
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--primary)]">
            <Settings className="size-3.5" />
            Settings
          </div>
          <BackButton
            label="Back"
            className="text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--foreground)]"
          />
        </header>

        {successMessage && (
          <div className="animate-in fade-in rounded-2xl border border-[var(--primary)]/30 bg-[var(--accent-soft)] p-4 text-sm font-medium text-[var(--kumquat-bright)]">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSaveAll} className="space-y-8">
          <SettingsCard
            title="AI Interview & Voice Configuration"
            description="Fine-tune how the Gemini Live voice agent interacts with you during mock sessions."
            icon={Mic}
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                  Interviewer Persona
                </label>
                {/* 30% — Secondary Surface & Input Border */}
                <select
                  value={settings.aiInterviewerPersona}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      aiInterviewerPersona: e.target.value,
                    })
                  }
                  className="w-full rounded-2xl border border-[var(--input)] bg-[var(--secondary)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition-all focus:border-[var(--ring)] focus:bg-[var(--card)] focus:ring-2 focus:ring-[var(--accent-soft)]"
                >
                  <option value="professional">
                    Professional & Constructive
                  </option>
                  <option value="strict">Strict FAANG Principal</option>
                  <option value="friendly">Friendly & Encouraging</option>
                </select>
                <p className="text-[11px] text-[var(--muted-foreground)]">
                  Affects the questioning style and tone of your AI feedback.
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                  Voice Speech Speed
                </label>
                <select
                  value={settings.aiVoiceSpeed}
                  onChange={(e) =>
                    setSettings({ ...settings, aiVoiceSpeed: e.target.value })
                  }
                  className="w-full rounded-2xl border border-[var(--input)] bg-[var(--secondary)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition-all focus:border-[var(--ring)] focus:bg-[var(--card)] focus:ring-2 focus:ring-[var(--accent-soft)]"
                >
                  <option value="0.9">0.9x (Slower)</option>
                  <option value="1.0">1.0x (Normal)</option>
                  <option value="1.1">1.1x (Faster)</option>
                </select>
                <p className="text-[11px] text-[var(--muted-foreground)]">
                  Playback speed for real-time WebRTC audio responses.
                </p>
              </div>
            </div>

            <div className="space-y-4 border-t border-[var(--border)] pt-4">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    Low-Latency WebRTC Audio
                  </span>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Stream voice audio over WebRTC to eliminate queuing delays.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.realtimeAudio}
                  onClick={() => handleToggle("realtimeAudio")}
                  className={toggleClass(settings.realtimeAudio)}
                >
                  <span className={thumbClass(settings.realtimeAudio)} />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <div className="space-y-0.5">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    Auto-Record Mock Sessions
                  </span>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Automatically save session transcripts and audio logs for
                    review.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.autoRecordSessions}
                  onClick={() => handleToggle("autoRecordSessions")}
                  className={toggleClass(settings.autoRecordSessions)}
                >
                  <span className={thumbClass(settings.autoRecordSessions)} />
                </button>
              </div>
            </div>
          </SettingsCard>

          <SettingsCard
            title="Notifications & Alerts"
            description="Manage how you receive feedback summaries and preparation reminders."
            icon={Bell}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <div className="space-y-0.5">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    Email Performance Reports
                  </span>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Receive detailed evaluation scores and improvement areas in
                    your inbox.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.emailNotifications}
                  onClick={() => handleToggle("emailNotifications")}
                  className={toggleClass(settings.emailNotifications)}
                >
                  <span className={thumbClass(settings.emailNotifications)} />
                </button>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
                <div className="space-y-0.5">
                  <span className="text-sm font-medium text-[var(--foreground)]">
                    Interview Schedule Reminders
                  </span>
                  <p className="text-xs text-[var(--muted-foreground)]">
                    Get notified prior to scheduled mock assessments or practice
                    blocks.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings.interviewReminders}
                  onClick={() => handleToggle("interviewReminders")}
                  className={toggleClass(settings.interviewReminders)}
                >
                  <span className={thumbClass(settings.interviewReminders)} />
                </button>
              </div>
            </div>
          </SettingsCard>

          <SettingsCard
            title="Account Security"
            description="Manage your active session tokens and secure authentication credentials."
            icon={Shield}
          >
            {/* 30% — Elevated Glass Panel */}
            <div className="flex flex-col gap-4 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-elevated)] p-5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-[var(--foreground)]">
                  JWT Session Authentication
                </p>
                <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
                  Tokens are securely stored via httpOnly cookies with automatic
                  refresh handling.
                </p>
              </div>
              {/* 10% — Kumquat Badge Highlight */}
              <Badge
                variant="outline"
                className="w-fit border-[var(--primary)]/40 bg-[var(--accent-soft)] text-[var(--kumquat-bright)]"
              >
                Secure & Active
              </Badge>
            </div>
          </SettingsCard>

          {/* 10% — Primary Kumquat Action */}
          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              disabled={isSaving}
              className="gap-2 rounded-xl bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--kumquat-bright)] focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
            >
              {isSaving ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <Save className="size-4" />
              )}
              {isSaving ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}