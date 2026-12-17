"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { SiteStatus, StatusResponse } from "@/lib/status";
import { cn } from "@/lib/utils";

const REFRESH_MS = 60_000;

/** `undefined` = still loading; `null` = the API itself failed */
type StatusMap = Record<string, SiteStatus> | null | undefined;

const StatusContext = createContext<StatusMap>(undefined);

/**
 * Fetches /api/status once after load, then every 60s while the tab is visible.
 * Never blocks rendering: cards render immediately with "checking…".
 */
export function LiveStatusProvider({ children }: { children: ReactNode }) {
  const [map, setMap] = useState<StatusMap>(undefined);

  useEffect(() => {
    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    let lastFetch = 0;

    async function load() {
      lastFetch = Date.now();
      try {
        const res = await fetch("/api/status");
        if (!res.ok) throw new Error(String(res.status));
        const data = (await res.json()) as StatusResponse;
        if (!cancelled) setMap(Object.fromEntries(data.results.map((r) => [r.slug, r])));
      } catch {
        if (!cancelled) setMap((prev) => prev ?? null);
      }
    }

    function start() {
      if (timer) return;
      if (Date.now() - lastFetch >= REFRESH_MS) void load();
      timer = setInterval(() => void load(), REFRESH_MS);
    }
    function stop() {
      clearInterval(timer);
      timer = undefined;
    }
    function onVisibility() {
      if (document.visibilityState === "visible") start();
      else stop();
    }

    if (document.visibilityState === "visible") start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelled = true;
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <StatusContext.Provider value={map}>{children}</StatusContext.Provider>;
}

/**
 * `● online` / `○ checking…` / `○ offline`. The response time is only in the tooltip.
 * Lives on its own fixed-height line so changing text never shifts layout.
 */
export function StatusIndicator({ slug, className }: { slug: string; className?: string }) {
  const map = useContext(StatusContext);
  const status = map?.[slug];
  const state = map === undefined ? "checking" : status?.ok ? "online" : "offline";

  return (
    <span
      title={state === "online" && status ? `Responded in ${status.ms}ms` : undefined}
      className={cn(
        "inline-flex h-4 items-center gap-1.5 font-mono text-xs whitespace-nowrap",
        state === "online" ? "text-muted" : "text-subtle",
        className,
      )}
    >
      {state === "online" ? (
        <span aria-hidden="true" className="relative flex size-2">
          <span className="bg-sun absolute inline-flex size-full rounded-full opacity-60 motion-safe:animate-ping" />
          <span className="bg-sun relative inline-flex size-2 rounded-full" />
        </span>
      ) : (
        <span aria-hidden="true" className="border-subtle size-2 rounded-full border" />
      )}
      {state === "online" ? "online" : state === "checking" ? "checking…" : "offline"}
    </span>
  );
}
