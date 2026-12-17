"use client";

import { useEffect } from "react";
import { profile } from "@/data/profile";

let greeted = false;

/** A little hello for developers who open DevTools. */
export function ConsoleGreeting() {
  useEffect(() => {
    if (greeted) return;
    greeted = true;
    const mono = "font-family: ui-monospace, monospace;";
    console.log(
      `%c☀ Hi, I'm Dielli — 'the sun' in Albanian. ${profile.email}`,
      `${mono} color:#fbbf24; background:#0b0a09; font-size:14px; font-weight:700; padding:8px 12px; border-radius:4px;`,
    );
    console.log(
      '%cTip: press Ctrl/⌘ K, or press ` to open the terminal and type "sun".',
      `${mono} font-size:12px; color:#9a918a;`,
    );
  }, []);
  return null;
}
