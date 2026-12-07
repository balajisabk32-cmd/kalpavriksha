"use client";

import { ArrowRight, BookOpenText, CheckCircle, ListNumbers, PlayCircle, Target } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { BrandMark } from "@/components/brand-mark";
import { LangSelect } from "@/components/landing/lang-select";
import { HOME_COPY } from "@/components/landing/home-copy";
import { PreviewStack } from "@/components/landing/preview-stack";
import { useReveal } from "@/components/landing/scroll-motion";
import { BackToTop, FOCUS, MobileMenu, SectionNav, type NavLink } from "@/components/landing/site-nav";
import { useLocale } from "@/components/locale-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { accentOf } from "@/modules/accents";
import { MODULES } from "@/modules/registry";

const PRIMARY = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-violet px-5 text-[15px] font-semibold text-white shadow-[0_1px_2px_rgb(24_18_43/0.2)] transition-[background-color,transform] duration-150 hover:bg-violet/90 active:scale-[0.98] dark:text-[#120e1f] ${FOCUS}`;
const SECONDARY = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line-strong px-5 text-[15px] font-semibold transition-[background-color,transform] duration-150 hover:bg-surface-2 active:scale-[0.98] ${FOCUS}`;
const INSIDE_ICONS = [BookOpenText, PlayCircle, ListNumbers, Target] as const;

/** Stagger index for `[data-reveal]` and `.kp-enter`; capped so long lists never wait. */
const stagger = (i: number) => ({ "--i": Math.min(i, 8) }) as CSSProperties;

export default function Home() {
  const { locale } = useLocale();
  const c = HOME_COPY[locale];
  const ta = locale === "ta";
  const signInShort = ta ? "உள்நுழை" : "Sign in";
  const links: readonly NavLink[] = [
    ["inside", c.nav.inside],
    ["subjects", c.nav.subjects],
    ["start", c.nav.start],
  ];
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);

  return (
    <div ref={root} className="min-h-[100dvh] bg-bg text-text">
      <a href="#main" className={`sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2 ${FOCUS}`}>
        {c.nav.inside}
      </a>

      <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur supports-[backdrop-filter]:bg-bg/80">
        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <Link id="home-link" href="/" className={`flex min-h-11 items-center gap-2 rounded-lg font-headline text-lg font-semibold tracking-tight ${FOCUS}`}>
            <BrandMark className="size-7 text-violet" strokeWidth={1.8} />
            <span className="max-sm:sr-only">{ta ? "கல்பவிருக்ஷா" : "Kalpavriksha"}</span>
          </Link>
          <SectionNav links={links} />
          <div className="flex items-center gap-2">
            <LangSelect />
            <ThemeToggle />
            <Link href="/sign-in" className={`hidden h-11 items-center whitespace-nowrap rounded-xl bg-violet px-4 text-sm font-semibold text-white transition-colors duration-150 hover:bg-violet/90 dark:text-[#120e1f] md:inline-flex ${FOCUS}`}>
              {signInShort}
            </Link>
            <MobileMenu links={links} signIn={c.signIn} labels={{ open: c.nav.menu, close: c.nav.close }} />
          </div>
        </div>
        {/* Reading progress: pure CSS scroll timeline, absent where unsupported. */}
        <span aria-hidden className="kp-scroll-progress" />
      </header>

      <main id="main">
        {/* Hero: what it is, who it's for, one action. */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-24 lg:pt-16">
          <div className="min-w-0">
            <h1 className={`font-headline font-semibold tracking-[-0.02em] text-balance ${ta ? "text-[2rem] leading-[1.25] sm:text-[2.6rem]" : "text-[2.5rem] leading-[1.05] sm:text-[3.6rem]"}`}>
              {c.title[0]} <span className="text-violet">{c.title[1]}</span>
            </h1>
            <p className="kp-enter mt-5 max-w-[34rem] text-[17px] leading-relaxed text-muted sm:text-lg" style={stagger(1)}>
              {c.lead}
            </p>
            <div className="kp-enter mt-8 flex flex-col gap-3 sm:flex-row" style={stagger(2)}>
              <Link href="/sign-in" className={`group ${PRIMARY}`}>
                {c.signIn} <ArrowRight size={18} weight="bold" aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
              <a href="#inside" className={SECONDARY}>
                {c.seeInside}
              </a>
            </div>
            <p className="kp-enter mt-3 text-sm text-muted" style={stagger(2)}>
              {c.loginNote}
            </p>
            <ul className="kp-enter mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm font-medium" style={stagger(3)}>
              {c.facts.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <CheckCircle size={18} weight="fill" className="text-success" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <PreviewStack c={c.preview} />
        </section>

        {/* Inside a chapter */}
        <section id="inside" className="scroll-mt-20 border-y border-line bg-surface">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:py-24">
            <div data-reveal="up">
              <h2 className="font-headline text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-4xl">{c.insideTitle}</h2>
              <p className="mt-4 max-w-md text-[17px] leading-relaxed text-muted">{c.insideLead}</p>
            </div>
            <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {c.inside.map((item, i) => {
                const Icon = INSIDE_ICONS[i]!;
                return (
                  <li key={item.title} data-reveal="up" style={stagger(i)} className="kp-flip-host">
                    <span className="kp-flip grid size-12 place-items-center rounded-xl bg-violet-deep text-violet">
                      <Icon size={26} weight="duotone" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-lg font-semibold leading-snug">{item.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{item.body}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Subjects */}
        <section id="subjects" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6 lg:py-24">
          <div data-reveal="up">
            <h2 className="font-headline text-3xl font-semibold tracking-[-0.02em] text-balance sm:text-4xl">{c.subjectsTitle}</h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted">{c.subjectsLead}</p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {c.subjects.map((s, i) => (
              <li key={s} data-reveal="scale" style={stagger(i)} className="rounded-full border border-line bg-surface px-4 py-2 text-[15px] font-medium">
                {s}
              </li>
            ))}
          </ul>

          <h2 data-reveal="up" className="mt-20 font-headline text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
            {c.modulesTitle}
          </h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {MODULES.map((m, i) => {
              const Icon = m.icon;
              return (
                <li key={m.id} data-reveal="up" style={stagger(i)}>
                  <Link href={`/m/${m.slug}`} className={`kp-row group flex items-center gap-4 rounded-lg py-5 transition-colors duration-150 hover:bg-surface-2/60 sm:px-2 ${FOCUS}`}>
                    <span className={`kp-row-icon grid size-12 shrink-0 place-items-center rounded-xl bg-surface-2 ${accentOf(m.accent).text}`}>
                      <Icon size={24} weight="duotone" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold">{m.title[locale]}</span>
                      <span className="block text-muted">{m.summary[locale]}</span>
                    </span>
                    <ArrowRight size={20} className="shrink-0 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-text" aria-hidden />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* How to start */}
        <section id="start" className="scroll-mt-20 border-t border-line bg-surface">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
            <h2 data-reveal="up" className="font-headline text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
              {c.startTitle}
            </h2>
            <ol className="relative mt-10 grid gap-8 sm:grid-cols-3">
              {c.steps.map((s, i) => (
                <li key={s.title} data-reveal="up" style={stagger(i)} className="kp-step relative flex gap-4 sm:flex-col">
                  <span className="relative z-[1] grid size-10 shrink-0 place-items-center rounded-full bg-violet-deep font-semibold tabular-nums text-violet-ink ring-4 ring-surface">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{s.title}</h3>
                    <p className="mt-1 leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div data-reveal="up" className="mt-12">
              <Link href="/sign-in" className={`group ${PRIMARY}`}>
                {c.signIn} <ArrowRight size={18} weight="bold" aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Trust */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div data-reveal="up" className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <BrandMark className="size-12 shrink-0 text-violet" strokeWidth={1.6} />
            <div>
              <h2 className="font-headline text-2xl font-semibold tracking-[-0.02em]">{c.trustTitle}</h2>
              <p className="mt-2 max-w-2xl leading-relaxed text-muted">{c.trustBody}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {c.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className={`rounded underline-offset-4 hover:text-text hover:underline ${FOCUS}`}>
              {c.privacy}
            </Link>
            <Link href="/sign-in" className={`rounded font-medium text-text underline-offset-4 hover:underline ${FOCUS}`}>
              {signInShort}
            </Link>
          </div>
        </div>
      </footer>

      <BackToTop label={c.nav.top} />
    </div>
  );
}
