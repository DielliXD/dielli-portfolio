import { cacheLife } from "next/cache";
import { connection } from "next/server";
import { shipped } from "@/data/projects";
import type { SiteStatus, StatusResponse } from "@/lib/status";

const TIMEOUT_MS = 5000;
const USER_AGENT = "dielli.dev status check (+https://github.com/DielliXD)";

/**
 * Any HTTP response below 500 means the server is up — some sites answer
 * bots with 403/405, which still proves they are online.
 */
async function request(url: string, method: "HEAD" | "GET"): Promise<number | null> {
  const start = performance.now();
  const res = await fetch(url, {
    method,
    redirect: "follow",
    cache: "no-store",
    headers: { "user-agent": USER_AGENT },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  // Don't download GET bodies we don't need
  if (method === "GET") await res.body?.cancel().catch(() => {});
  return res.status < 500 ? Math.round(performance.now() - start) : null;
}

async function ping(slug: string, url: string): Promise<SiteStatus> {
  for (const method of ["HEAD", "GET"] as const) {
    try {
      const ms = await request(url, method);
      if (ms !== null) return { slug, ok: true, ms };
    } catch {
      // network error / timeout → try GET, then give up
    }
  }
  return { slug, ok: false, ms: null };
}

/** Cached for 60 seconds (the Cache Components equivalent of `revalidate = 60`). */
async function checkAll(): Promise<StatusResponse> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 300 });

  const results = await Promise.all(shipped.map((p) => ping(p.slug, p.url)));
  return { checkedAt: new Date().toISOString(), results };
}

export async function GET() {
  // Always evaluated at request time — never pings the sites during `next build`
  await connection();
  const data = await checkAll();
  return Response.json(data, {
    headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=60" },
  });
}
