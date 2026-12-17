"use client";

import type { MouseEvent } from "react";
import { toggleTheme, useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { SUN_RAYS } from "../ui/sun-mark";

/**
 * Sunrise / sunset toggle. Pure CSS animation driven by the `.dark` class
 * (see `.tt-*` in globals.css): in day mode the sun is up with its rays;
 * switching to night it sets below the horizon and a moon appears.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useTheme();
  const next = theme === "dark" ? "light" : "dark";

  function onClick(e: MouseEvent<HTMLButtonElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={
        next === "light" ? "Switch to day mode (sunrise)" : "Switch to night mode (sunset)"
      }
      title={next === "light" ? "Sunrise" : "Sunset"}
      className={cn(
        "border-border text-muted hover:border-sun hover:text-fg inline-flex size-9 items-center justify-center rounded-md border transition-colors",
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        width={20}
        height={20}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          {/* Everything above the horizon is visible; the sun sets "behind" it */}
          <clipPath id="tt-sky">
            <rect x="0" y="0" width="24" height="19" />
          </clipPath>
        </defs>
        <g clipPath="url(#tt-sky)">
          <g className="tt-sun">
            <circle cx="12" cy="13" r="4" fill="var(--sun)" stroke="none" />
            <g className="tt-rays" stroke="var(--sun)">
              {SUN_RAYS.filter(([, y1]) => y1 <= 12.5).map(([x1, y1, x2, y2]) => (
                <line key={`${x1}-${y1}`} x1={x1} y1={y1 + 1} x2={x2} y2={y2 + 1} />
              ))}
            </g>
          </g>
          <path
            className="tt-moon"
            d="M15.5 4.5a6 6 0 1 0 4 9.6 4.8 4.8 0 0 1-4-9.6Z"
            fill="currentColor"
            stroke="none"
          />
        </g>
        <line x1="3" y1="19" x2="21" y2="19" />
      </svg>
    </button>
  );
}
