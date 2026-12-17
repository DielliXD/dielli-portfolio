"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import { heroInfo, heroStats, mailHref, openToWork, profile } from "@/data/profile";
import { HERO_INTRO_KEY } from "@/lib/hero-intro";
import { cn } from "@/lib/utils";
import { ArrowDownIcon, DownloadIcon } from "../ui/icons";
import { ExternalLink, FieldLabel } from "../ui/primitives";
import { SunlightCard } from "../work/sunlight-card";
import { SunriseGlow } from "./sunrise-glow";

/*
 * Terminal-style intro. Lines are typed (or faded in) one after another:
 *   "> whoami" is already there → name (25ms/letter) → pronunciation fades in (120ms)
 *   → cat role.txt (12ms/letter) → role (11ms/letter), cursor blinks 3 times at the end, then fades out.
 * Typing takes ~1.0s; then the description, stats and buttons fade in (200ms, 50ms
 * stagger), so the whole hero is in place at ~1.3s.
 *
 * Every line renders an invisible copy of its final text that reserves the space,
 * with the animated layer on top (aria-hidden), so nothing shifts. The <h1> above
 * holds the full name for screen readers and crawlers from the server render.
 * Plays once per session (see lib/hero-intro.ts); instant with reduced motion;
 * any click or key press skips to the end.
 */

type ScriptLine = {
  kind: "cmd" | "out";
  text: string;
  className: string;
  /** "type" = letter by letter, "fade" = whole line fades in */
  mode: "type" | "fade";
  /** ms per character when typed */
  speed: number;
  /** pause before the line starts, with the cursor blinking where it is */
  before: number;
};

const script: readonly ScriptLine[] = [
  {
    kind: "cmd",
    text: "whoami",
    className: "font-mono text-sm text-muted",
    // Shown from the first paint (see START), never typed
    mode: "type",
    speed: 0,
    before: 0,
  },
  {
    kind: "out",
    text: profile.name,
    className: "mt-1 text-4xl font-semibold tracking-tight text-fg sm:text-6xl",
    mode: "type",
    speed: 25,
    before: 0,
  },
  {
    kind: "out",
    text: `/ˈdjɛl.li/ — "the sun" in Albanian`,
    className: "mt-2 font-mono text-xs text-subtle sm:text-sm",
    mode: "fade",
    speed: 0,
    before: 0,
  },
  {
    kind: "cmd",
    text: "cat role.txt",
    className: "mt-5 font-mono text-sm text-muted",
    mode: "type",
    speed: 12,
    before: 30,
  },
  {
    kind: "out",
    text: profile.role,
    className: "mt-1 text-xl font-medium text-muted sm:text-2xl",
    mode: "type",
    speed: 11,
    before: 20,
  },
];

const LAST = script.length - 1;

type Phase = "done" | "play" | "typing";

function subscribePhase(cb: () => void) {
  const observer = new MutationObserver(cb);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-hero"] });
  return () => observer.disconnect();
}
function getPhase(): Phase {
  const v = document.documentElement.getAttribute("data-hero");
  return v === "play" || v === "typing" ? v : "done";
}

function finishIntro() {
  document.documentElement.removeAttribute("data-hero");
}

/** `typing` = currently typing line `line`; otherwise waiting before it. */
type Pos = { line: number; char: number; typing: boolean };
// Start on the name: "> whoami" (line 0) is already typed
const START: Pos = { line: 1, char: 0, typing: false };

function useHeroIntro(): { phase: Phase; pos: Pos } {
  // The server always renders the finished hero ("done")
  const phase = useSyncExternalStore(subscribePhase, getPhase, () => "done" as const);
  const [pos, setPos] = useState<Pos>(START);

  // Take over from the pre-paint script: mark the session, then start typing
  useEffect(() => {
    if (phase !== "play") return;
    try {
      sessionStorage.setItem(HERO_INTRO_KEY, "1");
    } catch {
      /* private mode: the intro may replay, that's fine */
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) finishIntro();
    else document.documentElement.setAttribute("data-hero", "typing");
  }, [phase]);

  // Any click or key press skips to the end
  useEffect(() => {
    if (phase !== "typing") return;
    window.addEventListener("pointerdown", finishIntro);
    window.addEventListener("keydown", finishIntro);
    return () => {
      window.removeEventListener("pointerdown", finishIntro);
      window.removeEventListener("keydown", finishIntro);
    };
  }, [phase]);

  // The timeline is driven by the clock, not by chained timeouts: each tick works
  // out what should be visible after `elapsed` ms, so slow or late timers can never
  // stretch the total duration (it always ends at TOTAL_MS).
  useEffect(() => {
    if (phase !== "typing") return;
    const t0 = performance.now();
    let timer = 0;
    const tick = () => {
      const elapsed = performance.now() - t0;
      if (elapsed >= TOTAL_MS) {
        finishIntro();
        return;
      }
      const next = posAt(elapsed);
      setPos((prev) =>
        prev.line === next.line && prev.char === next.char && prev.typing === next.typing
          ? prev
          : next,
      );
      timer = window.setTimeout(tick, 8);
    };
    timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, [phase]);

  return { phase, pos };
}

/** When each line starts and ends (ms after typing begins). "> whoami" is pre-typed. */
const timeline = (() => {
  let t = 0;
  return script.map((line, i) => {
    if (i < START.line) return { start: 0, end: 0 };
    const start = t + line.before;
    const end = line.mode === "type" ? start + line.text.length * line.speed : start;
    t = end;
    return { start, end };
  });
})();
const TOTAL_MS = timeline[LAST]?.end ?? 0;

/** Where the typing is `elapsed` ms after it began. */
function posAt(elapsed: number): Pos {
  for (let i = START.line; i < script.length; i++) {
    const line = script[i];
    const span = timeline[i];
    if (!line || !span) continue;
    if (elapsed < span.start) return { line: i, char: 0, typing: false };
    if (line.mode === "type" && elapsed < span.end) {
      const char = Math.min(line.text.length, Math.floor((elapsed - span.start) / line.speed) + 1);
      return { line: i, char, typing: true };
    }
  }
  return { line: script.length, char: 0, typing: false };
}

/** The last typed line before `line`: where the cursor waits during a pause. */
function previousTypedLine(line: number): number {
  for (let i = Math.min(line, script.length) - 1; i >= 0; i--) {
    if (script[i]?.mode === "type") return i;
  }
  return 0;
}

/** `done`: blink a few more times at the end of the role, then fade away. */
function Cursor({ blink, done }: { blink: boolean; done: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-sun ml-1 inline-block h-[1em] w-[0.5em] translate-y-[0.15em]",
        done ? "cursor-done" : blink && "cursor-blink",
      )}
    />
  );
}

/** Staggered fade-in after the role is typed (see .hero-fade in globals.css). */
const fadeStyle = (i: number) => ({ "--i": i }) as CSSProperties;

function InfoPanel({ className }: { className?: string }) {
  const link =
    "tap-target font-mono text-sm text-accent underline-offset-4 hover:underline focus-visible:underline";
  return (
    <aside
      aria-label="Quick info"
      className={cn("border-border bg-surface/80 rounded-lg border p-5 sm:p-6", className)}
    >
      <dl className="space-y-4">
        {heroInfo.map((row) => (
          <div key={row.label}>
            <dt>
              <FieldLabel>{row.label}</FieldLabel>
            </dt>
            <dd className="text-fg mt-1 text-sm">
              {row.value}
              {row.detail ? <span className="text-muted block">{row.detail}</span> : null}
            </dd>
          </div>
        ))}
      </dl>
      <ul className="border-border mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t pt-4">
        <li>
          <ExternalLink href={profile.github} className={link}>
            GitHub
          </ExternalLink>
        </li>
        <li>
          <ExternalLink href={profile.linkedin} className={link}>
            LinkedIn
          </ExternalLink>
        </li>
        <li>
          <a href={mailHref} className={link}>
            Email
          </a>
        </li>
      </ul>
    </aside>
  );
}

export function Hero() {
  const { phase, pos } = useHeroIntro();
  const done = phase === "done";
  // Where the cursor sits: the line being typed, or the last typed line during a pause
  const cursorLine = done ? LAST : pos.typing ? pos.line : previousTypedLine(pos.line);

  return (
    <div className="relative isolate overflow-hidden">
      <SunriseGlow />
      <section
        id="top"
        aria-labelledby="hero-heading"
        className="mx-auto grid w-full max-w-[1100px] items-center gap-10 px-4 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1fr_300px] lg:pb-36 lg:gap-16"
      >
        <div>
          {openToWork ? (
            <p className="border-border text-muted mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs">
              <span aria-hidden="true" className="bg-sun size-2 rounded-full" />
              Open to work
            </p>
          ) : null}

          {/* Accessible, fully rendered version for screen readers and crawlers */}
          <h1 id="hero-heading" className="sr-only">
            {profile.name} — {profile.role}
          </h1>
          <p className="sr-only">Dielli means &quot;the sun&quot; in Albanian.</p>

          {/* Visual typing terminal; every line reserves its final size, so nothing shifts */}
          <div aria-hidden="true">
            {script.map((line, i) => {
              const reached = done || i < pos.line;
              const isTyping = !done && pos.typing && i === pos.line;
              let visible = "";
              if (line.mode === "fade" || reached) visible = line.text;
              else if (isTyping) visible = line.text.slice(0, pos.char);
              const showPrompt = line.kind === "cmd" && (reached || isTyping);

              return (
                <div key={i} className={cn("relative leading-tight", line.className)}>
                  <span className="invisible">
                    {line.kind === "cmd" ? "> " : ""}
                    {line.text}
                  </span>
                  <span
                    className={cn(
                      "absolute inset-0",
                      // "> whoami" stays visible from the first paint; the rest waits for the intro
                      i > 0 && "hero-typed",
                      // Hide instantly, fade in over 120ms once reached
                      line.mode === "fade" &&
                        (reached ? "transition-opacity duration-[120ms]" : "opacity-0"),
                    )}
                  >
                    {showPrompt ? <span className="text-accent">&gt; </span> : null}
                    {visible}
                    {i === cursorLine ? <Cursor blink={done || !pos.typing} done={done} /> : null}
                  </span>
                </div>
              );
            })}
          </div>

          <p style={fadeStyle(0)} className="hero-fade text-muted mt-6 max-w-xl text-lg">
            {profile.intro}
          </p>

          <p
            style={fadeStyle(1)}
            className="hero-fade text-subtle mt-4 font-mono text-xs sm:text-sm"
          >
            {heroStats.map((stat, i) => (
              <span key={stat}>
                {i > 0 ? <span aria-hidden="true"> · </span> : null}
                <span className="text-fg">{stat}</span>
              </span>
            ))}
          </p>

          <div style={fadeStyle(2)} className="hero-fade mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="bg-sun text-accent-fg inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90"
            >
              View my work
              <ArrowDownIcon width={16} height={16} />
            </a>
            <a
              href={profile.cv}
              download
              className="border-border-strong text-fg hover:border-accent hover:text-accent inline-flex items-center gap-2 rounded-md border px-5 py-2.5 text-sm font-semibold transition-colors"
            >
              Download CV
              <DownloadIcon width={16} height={16} />
            </a>
          </div>
        </div>

        <SunlightCard soft>
          <InfoPanel />
        </SunlightCard>
      </section>
    </div>
  );
}
