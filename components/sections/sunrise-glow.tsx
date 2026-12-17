"use client";

import { useEffect, useRef } from "react";

const MAX_SHIFT = 40; // px
const EASE = 0.08; // lerp factor per frame

/**
 * Soft amber "sunrise" glow rising from the bottom of the hero.
 * On desktop it drifts up to 40px toward the pointer (eased).
 * Static on touch devices, small screens and with prefers-reduced-motion.
 */
export function SunriseGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const mq = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    if (!el || !mq.matches) return;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const clamp = (n: number) => Math.max(-MAX_SHIFT, Math.min(MAX_SHIFT, n));

    const tick = () => {
      x += (tx - x) * EASE;
      y += (ty - y) * EASE;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      raf = Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      tx = clamp((e.clientX / window.innerWidth - 0.5) * MAX_SHIFT * 2);
      ty = clamp((e.clientY / window.innerHeight - 0.5) * MAX_SHIFT * 2);
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,black_35%,black_75%,transparent)]"
    >
      <div
        ref={ref}
        className="absolute bottom-0 left-1/2 h-[620px] w-[min(1200px,150vw)] -translate-x-1/2 translate-y-1/2 rounded-full blur-3xl will-change-transform"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />
    </div>
  );
}
