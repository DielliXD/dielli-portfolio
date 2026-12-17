/** Shared types for /api/status (server) and the live indicators (client). */
export type SiteStatus = {
  slug: string;
  ok: boolean;
  /** Response time in ms, `null` when the site could not be reached */
  ms: number | null;
};

export type StatusResponse = {
  checkedAt: string;
  results: SiteStatus[];
};
