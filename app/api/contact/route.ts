import { CONTACT_LIMITS, validateContact, type ContactInput, type ContactResponse } from "@/lib/contact";
import { contactEmailHtml, contactEmailSubject, contactEmailText } from "@/lib/contact-email";

/*
 * Sends contact form messages to your inbox through Resend (https://resend.com).
 * Needs two environment variables (see .env.example):
 *   RESEND_API_KEY    — your Resend API key
 *   CONTACT_TO_EMAIL  — where messages go (your email)
 * Optional: CONTACT_FROM_EMAIL — a sender on a domain you verified in Resend.
 * Without a verified domain, Resend's test sender only delivers to the email of
 * your own Resend account, which is exactly what a portfolio needs.
 */

const RESEND_URL = "https://api.resend.com/emails";
const MIN_FILL_MS = 3000;

// Best-effort rate limit per IP (per server instance): 5 messages per 10 minutes
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function reply(body: ContactResponse, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  let input: ContactInput;
  try {
    input = (await request.json()) as ContactInput;
  } catch {
    return reply({ ok: false, error: "Invalid request." }, 400);
  }

  const name = String(input.name ?? "").slice(0, CONTACT_LIMITS.name + 1);
  const email = String(input.email ?? "").slice(0, CONTACT_LIMITS.email + 1);
  const message = String(input.message ?? "").slice(0, CONTACT_LIMITS.message + 1);

  // Bots: filled the hidden field, or submitted faster than a person can type.
  // Pretend it worked so they don't retry.
  const tooFast = typeof input.startedAt === "number" && Date.now() - input.startedAt < MIN_FILL_MS;
  if (input.company || tooFast) return reply({ ok: true });

  const invalid = validateContact({ name, email, message });
  if (invalid) return reply({ ok: false, ...invalid }, 400);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) {
    return reply({ ok: false, error: "Too many messages. Please try again later." }, 429);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("[contact] RESEND_API_KEY or CONTACT_TO_EMAIL is not set");
    return reply({ ok: false, error: "The form isn't set up yet. Please email me directly." }, 503);
  }

  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  const msg = { name: name.trim(), email: email.trim(), message: message.trim() };
  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: msg.email,
        subject: contactEmailSubject(msg),
        html: contactEmailHtml(msg),
        text: contactEmailText(msg),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
      return reply({ ok: false, error: "Couldn't send right now. Please email me directly." }, 502);
    }
  } catch (err) {
    console.error("[contact] Resend request failed", err);
    return reply({ ok: false, error: "Couldn't send right now. Please email me directly." }, 502);
  }

  return reply({ ok: true });
}
