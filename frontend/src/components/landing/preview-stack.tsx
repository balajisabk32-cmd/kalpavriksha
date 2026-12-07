"use client";

import { CheckCircle, PlayCircle } from "@phosphor-icons/react/ssr";
import { useEffect, useRef } from "react";
import type { HOME_COPY } from "@/components/landing/home-copy";
import { motionOff } from "@/components/landing/scroll-motion";

type PreviewCopy = (typeof HOME_COPY)[keyof typeof HOME_COPY]["preview"];

const CARD = "rounded-2xl border border-line bg-surface";

/**
 * The hero still of a chapter, as three real screens stacked in CSS 3D:
 * video at the back, a worked exercise in the middle, the quiz in front.
 * The stack fans out as the page scrolls and leans toward a mouse pointer.
 * No WebGL: three transformed boxes, driven by CSS variables. Still under
 * reduced motion and the calm switch.
 */
export function PreviewStack({ c }: { c: PreviewCopy }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || motionOff()) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const now = { x: 0, y: 0, p: 0 };
    const goal = { x: 0, y: 0, p: 0 };
    let raf = 0;

    const tick = () => {
      now.x += (goal.x - now.x) * 0.12;
      now.y += (goal.y - now.y) * 0.12;
      now.p += (goal.p - now.p) * 0.2;
      el.style.setProperty("--tx", now.x.toFixed(4));
      el.style.setProperty("--ty", now.y.toFixed(4));
      el.style.setProperty("--p", now.p.toFixed(4));
      const settled = Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) + Math.abs(goal.p - now.p) < 0.002;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      goal.p = Math.min(1, Math.max(0, window.scrollY / 520));
      kick();
    };
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      goal.x = (e.clientX - r.left) / r.width - 0.5;
      goal.y = (e.clientY - r.top) / r.height - 0.5;
      kick();
    };
    const onLeave = () => {
      goal.x = 0;
      goal.y = 0;
      kick();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (fine) {
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <figure className="kp-enter relative min-w-0 overflow-x-clip lg:overflow-x-visible" style={{ "--i": 3 } as React.CSSProperties}>
      <div ref={ref} aria-hidden className="kp-stack pr-4 sm:pr-8">
        <div className="kp-stack-inner grid">
          {/* Back: the chapter video */}
          <div className={`kp-layer kp-layer-3 ${CARD} p-4`}>
            <p className="flex items-center gap-2 text-[13px] font-semibold text-violet">
              <PlayCircle size={18} weight="fill" /> {c.tabs[1]}
            </p>
            <div className="mt-3 grid aspect-video place-items-center rounded-xl bg-violet-deep">
              <PlayCircle size={44} weight="fill" className="text-violet" />
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line-strong">
              <div className="h-full w-2/5 rounded-full bg-violet" />
            </div>
          </div>

          {/* Middle: an exercise, solved step by step */}
          <div className={`kp-layer kp-layer-2 ${CARD} p-4`}>
            <p className="text-[13px] font-semibold text-violet">{c.tabs[2]}</p>
            <ol className="mt-3 flex flex-col gap-2 font-mono text-[15px]">
              {["x² − 5x + 6 = 0", "(x − 2)(x − 3) = 0", "x = 2, x = 3"].map((step, i) => (
                <li key={step} className="flex items-center gap-3 rounded-lg bg-surface-2 px-3 py-2">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-violet-deep font-sans text-xs font-semibold text-violet-ink">{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Front: the quiz */}
          <div className={`kp-layer kp-layer-1 overflow-hidden ${CARD} shadow-[0_24px_60px_-28px_rgb(36_24_72/0.35)]`}>
            <div className="border-b border-line px-5 py-4">
              <p className="text-xs font-medium text-muted">{c.crumbs}</p>
              <p className="mt-0.5 font-headline text-lg font-semibold">{c.chapter}</p>
              <div className="mt-3 flex gap-1.5 overflow-hidden">
                {c.tabs.map((tab, i) => (
                  <span key={tab} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] font-medium ${i === 3 ? "bg-violet text-white dark:text-[#120e1f]" : "bg-surface-2 text-muted"}`}>
                    {tab}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-5 pb-16">
              <div className="flex items-center justify-between gap-3">
                <p className="text-[13px] font-semibold text-violet">{c.question}</p>
                <div className="flex gap-1">
                  {Array.from({ length: 10 }, (_, i) => (
                    <span key={i} className={`h-1.5 w-3.5 rounded-full ${i < 3 ? "bg-success" : i === 3 ? "bg-violet" : "bg-line-strong"}`} />
                  ))}
                </div>
              </div>
              <p className="mt-3 text-[17px] font-semibold">{c.q}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {c.options.map((o, i) => (
                  <li key={o} className={`flex items-center justify-between rounded-xl border px-4 py-3 font-mono text-[15px] ${i === 1 ? "border-success/60 bg-success/10" : "border-line"}`}>
                    <span>
                      <span className="mr-2 font-sans font-semibold text-muted">({String.fromCharCode(97 + i)})</span>
                      {o}
                    </span>
                    {i === 1 && <CheckCircle size={20} weight="fill" className="text-success" />}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The answer feedback floats off the card, nearest to the reader. */}
          <p className="kp-layer kp-pop flex items-center gap-2 self-end justify-self-start rounded-xl border border-success/40 bg-surface px-4 py-2.5 text-sm font-semibold text-success shadow-[0_14px_30px_-14px_rgb(21_128_61/0.45)]">
            <CheckCircle size={18} weight="fill" className="shrink-0" />
            {c.right}
          </p>
        </div>
      </div>
      <figcaption className="mt-9 text-center text-sm text-muted">{c.caption}</figcaption>
    </figure>
  );
}
