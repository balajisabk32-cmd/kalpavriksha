"use client";

import { type RefObject, useEffect, useState } from "react";
import { isCalm } from "@/lib/comfort";

/** True when the student (or their device) asked for still screens. */
export function motionOff(): boolean {
  if (typeof window === "undefined") return true;
  return isCalm() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scroll reveal for every `[data-reveal]` element inside `root`.
 *
 * Only elements still below the fold are hidden, and only by this script
 * (`data-reveal-state="hidden"`), so content is never invisible without JS,
 * after a language switch remounts it, in print, or with reduced motion / calm.
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === "undefined" || motionOff()) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.revealState = "shown";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 },
    );

    const arm = (node: Element) => {
      if (!(node instanceof HTMLElement) || node.dataset.revealState === "shown") return;
      // Already hidden by an earlier run of this effect (Strict Mode, fast refresh): observe it again.
      if (node.dataset.revealState !== "hidden" && node.getBoundingClientRect().top < window.innerHeight * 0.92) {
        node.dataset.revealState = "shown";
        return;
      }
      node.dataset.revealState = "hidden";
      io.observe(node);
    };

    el.querySelectorAll("[data-reveal]").forEach(arm);
    // Locale switches remount keyed lists; arm the new nodes too.
    const mo = new MutationObserver((muts) => {
      for (const m of muts)
        m.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches("[data-reveal]")) arm(n);
          n.querySelectorAll("[data-reveal]").forEach(arm);
        });
    });
    mo.observe(el, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [root]);
}

/** Which of `ids` is in the middle band of the screen, for `aria-current` in the nav. Pass a stable array. */
export function useScrollSpy(ids: readonly string[]): string | null {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        setActive(ids.findLast((id) => visible.has(id)) ?? null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of ids) {
      const node = document.getElementById(id);
      if (node) io.observe(node);
    }
    return () => io.disconnect();
  }, [ids]);

  return active;
}

/** True once the page has scrolled past `px`. Throttled to one read per frame. */
export function useScrolledPast(px: number): boolean {
  const [past, setPast] = useState(false);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      setPast(window.scrollY > px);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [px]);

  return past;
}
