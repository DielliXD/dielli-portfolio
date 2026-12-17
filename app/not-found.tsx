import type { Metadata } from "next";
import Link from "next/link";
import { SUN_RAYS } from "@/components/ui/sun-mark";

export const metadata: Metadata = {
  title: "404 — Page not found · Dielli Baldedaj",
};

/** A sun half-way below the horizon, with fading reflections. */
function Sunset() {
  return (
    <svg
      viewBox="0 0 240 140"
      className="text-sun mx-auto w-full max-w-[280px]"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="above-horizon">
          <rect x="0" y="0" width="240" height="96" />
        </clipPath>
        <radialGradient id="sunset-glow" cx="50%" cy="100%" r="60%">
          <stop offset="0%" stopColor="var(--sun)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--sun)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="16" width="240" height="80" fill="url(#sunset-glow)" />
      <g clipPath="url(#above-horizon)">
        <g transform="translate(120 100) scale(4.2) translate(-12 -12)">
          <circle cx="12" cy="12" r="4.5" fill="currentColor" />
          {SUN_RAYS.map(([x1, y1, x2, y2]) => (
            <line
              key={`${x1}-${y1}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.7"
            />
          ))}
        </g>
      </g>
      <line x1="16" y1="96" x2="224" y2="96" stroke="var(--border-strong)" strokeWidth="1.5" />
      {/* reflections on the water */}
      <line
        x1="96"
        y1="106"
        x2="144"
        y2="106"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <line
        x1="106"
        y1="116"
        x2="134"
        y2="116"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.3"
      />
      <line
        x1="114"
        y1="126"
        x2="126"
        y2="126"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.18"
      />
    </svg>
  );
}

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-dvh w-full max-w-[1100px] flex-col items-center justify-center px-4 py-16 text-center sm:px-8"
    >
      <Sunset />
      <p className="text-subtle mt-8 font-mono text-sm">404</p>
      <h1 className="text-fg mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
        This page set below the horizon.
      </h1>
      <p className="text-muted mt-3 max-w-md">
        The link might be old, or the page never existed. The sun is still up on the home page.
      </p>
      <Link
        href="/"
        className="bg-sun text-accent-fg mt-8 inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
      >
        ← Back home
      </Link>
    </main>
  );
}
