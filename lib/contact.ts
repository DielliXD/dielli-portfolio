/** Shared by the contact form (client) and /api/contact (server). */

export const CONTACT_LIMITS = { name: 100, email: 200, message: 5000, messageMin: 10 } as const;

export type ContactInput = {
  name: string;
  email: string;
  message: string;
  /** Honeypot: hidden from people, bots fill it in */
  company?: string;
  /** When the form was shown (ms since epoch); submissions faster than a few seconds are bots */
  startedAt?: number;
};

export type ContactField = "name" | "email" | "message";

export type ContactResponse =
  | { ok: true }
  | { ok: false; error: string; field?: ContactField };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Returns an error for the first invalid field, or null when everything is fine. */
export function validateContact(
  input: Pick<ContactInput, "name" | "email" | "message">,
): { field: ContactField; error: string } | null {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  if (!name) return { field: "name", error: "Please enter your name." };
  if (name.length > CONTACT_LIMITS.name) return { field: "name", error: "That name is too long." };
  if (!EMAIL_RE.test(email) || email.length > CONTACT_LIMITS.email)
    return { field: "email", error: "Please enter a valid email address." };
  if (message.length < CONTACT_LIMITS.messageMin)
    return { field: "message", error: "Please write a few more words." };
  if (message.length > CONTACT_LIMITS.message)
    return { field: "message", error: "That message is too long." };
  return null;
}
