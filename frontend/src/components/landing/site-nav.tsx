"use client";

import { ArrowUp, List, X } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { useScrolledPast, useScrollSpy } from "@/components/landing/scroll-motion";

export const FOCUS =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

export type NavLink = readonly [id: string, label: string];

const SECTION_IDS = ["inside", "subjects", "start"] as const;

/** Desktop section links, with the section on screen marked as current. */
export function SectionNav({ links }: { links: readonly NavLink[] }) {
  const active = useScrollSpy(SECTION_IDS);
  return (
    <nav aria-label="Sections" className="hidden items-center gap-1 text-sm font-medium text-muted lg:flex">
      {links.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "true" : undefined}
          className={`relative inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-3 transition-colors duration-150 hover:bg-surface-2 hover:text-text aria-[current]:text-text ${FOCUS}`}
        >
          {label}
          <span aria-hidden className="kp-nav-dot" />
        </a>
      ))}
    </nav>
  );
}

/** Phone and tablet menu: the section links (header shows them from `lg`) and sign-in. */
export function MobileMenu({ links, signIn, labels }: { links: readonly NavLink[]; signIn: string; labels: { open: string; close: string } }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !button.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen((v) => !v)}
        className={`grid size-11 place-items-center rounded-xl border border-line-strong transition-colors duration-150 hover:bg-surface-2 active:scale-95 ${FOCUS}`}
      >
        {open ? <X size={20} weight="bold" aria-hidden /> : <List size={20} weight="bold" aria-hidden />}
      </button>
      <div
        ref={panel}
        id={id}
        hidden={!open}
        className="kp-menu absolute inset-x-0 top-full border-b border-line bg-bg px-4 pb-5 pt-2 shadow-[0_18px_40px_-24px_rgb(36_24_72/0.35)]"
      >
        <nav aria-label="Sections">
          <ul className="flex flex-col">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={`#${href}`} onClick={close} className={`flex min-h-12 items-center rounded-lg px-3 text-base font-medium hover:bg-surface-2 ${FOCUS}`}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href="/sign-in"
          onClick={close}
          className={`mt-3 flex min-h-12 items-center justify-center rounded-xl bg-violet px-4 font-semibold text-white dark:text-[#120e1f] ${FOCUS}`}
        >
          {signIn}
        </Link>
      </div>
    </div>
  );
}

/** Appears once the reader is well down the page; returns them (and keyboard focus) to the top. */
export function BackToTop({ label }: { label: string }) {
  const show = useScrolledPast(900);
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      data-show={show}
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.getElementById("home-link")?.focus({ preventScroll: true });
      }}
      className={`kp-top fixed bottom-5 right-5 z-30 grid size-12 place-items-center rounded-full border border-line-strong bg-surface text-text shadow-[0_10px_28px_-12px_rgb(36_24_72/0.45)] hover:bg-surface-2 ${FOCUS}`}
    >
      <ArrowUp size={20} weight="bold" aria-hidden />
    </button>
  );
}
