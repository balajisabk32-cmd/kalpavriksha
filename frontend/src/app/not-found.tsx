"use client";

import Link from "next/link";
import { ArrowLeft, BookOpenText, House } from "@phosphor-icons/react/ssr";
import { BrandMark } from "@/components/brand-mark";
import { ChromeWaves } from "@/components/landing/chrome-waves";
import { useLocale } from "@/components/locale-provider";

export const NOT_FOUND_COPY = {
  en: {
    brand: "Kalpavriksha",
    home: "Home",
    title: "Page Not Found",
    body: "The requested page or learning resource doesn't exist or has moved to another branch.",
    learn: "Digital Learning",
    backHome: "Back to Home",
    footer: "Kalpavriksha Learning Platform",
  },
  ta: {
    brand: "கல்பவிருக்ஷா",
    home: "முகப்பு",
    title: "பக்கம் கிடைக்கவில்லை",
    body: "நீங்கள் தேடிய பக்கம் அல்லது பாடப் பகுதி இல்லை, அல்லது வேறொரு இடத்திற்கு மாற்றப்பட்டுள்ளது.",
    learn: "டிஜிட்டல் கற்றல்",
    backHome: "முகப்புக்குத் திரும்பு",
    footer: "கல்பவிருக்ஷா கற்றல் தளம்",
  },
} as const;

export default function NotFound() {
  const { locale } = useLocale();
  const c = NOT_FOUND_COPY[locale];

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#070312] text-white">
      <ChromeWaves />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 py-6">
        <Link href="/" className="group flex items-center gap-3 transition-opacity hover:opacity-90">
          <div className="relative size-10 shrink-0 overflow-hidden rounded-xl border border-purple-500/30 bg-purple-950/60 p-1.5 shadow-[0_0_12px_rgba(168,85,247,0.3)]">
            <BrandMark className="size-full text-purple-400" />
          </div>
          <div>
            <span className="block font-display text-base font-bold tracking-tight text-white">{c.brand}</span>
            <span className="block font-mono text-[10px] text-purple-300/60">கல்பவிருக்ஷா</span>
          </div>
        </Link>

        <Link
          href="/"
          className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 font-mono text-xs text-purple-200 transition-colors hover:bg-white/[0.08]"
        >
          <House size={14} />
          <span>{c.home}</span>
        </Link>
      </header>

      {/* Main 404 Hero */}
      <main className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center px-6 py-12 text-center">
        <div className="relative mb-6">
          <div className="pointer-events-none absolute -inset-6 rounded-full bg-purple-600/20 blur-2xl" />
          <span className="relative select-none bg-gradient-to-b from-white via-purple-200 to-purple-500/50 bg-clip-text font-display text-[96px] font-black leading-none tracking-tight text-transparent sm:text-[120px]">
            404
          </span>
        </div>

        <h1 className="mb-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">{c.title}</h1>
        <p className="mb-8 max-w-sm font-mono text-xs leading-relaxed text-purple-300/70 sm:text-sm">{c.body}</p>

        {/* Quick Action Navigation */}
        <div className="flex w-full flex-col items-center gap-3 sm:flex-row">
          <Link
            href="/m/learn"
            className="inline-flex w-full flex-1 items-center justify-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-display text-xs font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all hover:scale-[1.02] hover:bg-purple-500 active:scale-[0.98] sm:w-auto"
          >
            <BookOpenText size={16} weight="bold" />
            <span>{c.learn}</span>
          </Link>
          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 font-display text-xs font-bold text-purple-200 transition-colors hover:bg-white/[0.08] sm:w-auto"
          >
            <ArrowLeft size={16} />
            <span>{c.backHome}</span>
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-6 text-center font-mono text-[11px] text-purple-300/40">{c.footer}</footer>
    </div>
  );
}
