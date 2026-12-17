"use client";

import { useEffect } from "react";

/** Desktop pointer only, and only when the user allows motion. */
export const SUNLIGHT_QUERY =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/**
 * One pointer listener for every sunlight effect on the page:
 *  - sets --mx / --my on <html> for the page-wide light behind the content
 *  - lights the `.sunlight-card` under the cursor and sets its --cx / --cy
 * Updates run once per animation frame and never re-render React.
 * Renders the page light itself: a soft window that only shows a brighter copy
 * of the background grid (it sits behind all content).
 */
export function CursorLight() {
  useEffect(() => {
    const mq = window.matchMedia(SUNLIGHT_QUERY);
    const root = document.documentElement;
    let x = 0;
    let y = 0;
    let raf = 0;
    let target: Element | null = null;
    let active: HTMLElement | null = null;
    let enabled = false;

    const setActive = (card: HTMLElement | null) => {
      if (card === active) return;
      active?.classList.remove("is-lit");
      card?.classList.add("is-lit");
      active = card;
    };

    const frame = () => {
      raf = 0;
      root.style.setProperty("--mx", `${x}px`);
      root.style.setProperty("--my", `${y}px`);
      const card = target?.closest<HTMLElement>(".sunlight-card") ?? null;
      setActive(card);
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--cx", `${x - r.left}px`);
        card.style.setProperty("--cy", `${y - r.top}px`);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      target = e.target instanceof Element ? e.target : null;
      root.classList.add("cursor-in");
      schedule();
    };
    // Scrolling moves content under a still cursor
    const onScroll = () => {
      if (!root.classList.contains("cursor-in")) return;
      target = document.elementFromPoint(x, y);
      schedule();
    };
    const onOut = (e: PointerEvent) => {
      if (e.relatedTarget) return; // still inside the page
      root.classList.remove("cursor-in");
      setActive(null);
    };

    const enable = () => {
      if (enabled) return;
      enabled = true;
      root.classList.add("cursor-light");
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerout", onOut, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
    };
    const disable = () => {
      if (!enabled) return;
      enabled = false;
      root.classList.remove("cursor-light", "cursor-in");
      setActive(null);
      cancelAnimationFrame(raf);
      raf = 0;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onOut);
      window.removeEventListener("scroll", onScroll);
    };
    const sync = () => (mq.matches ? enable() : disable());

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      disable();
    };
  }, []);

  return (
    <div aria-hidden="true" className="cursor-light-window pointer-events-none fixed -z-10">
      <div className="cursor-light-grid" />
    </div>
  );
}
