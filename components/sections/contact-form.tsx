"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { mailHref, profile } from "@/data/profile";
import {
  CONTACT_LIMITS,
  validateContact,
  type ContactField,
  type ContactResponse,
} from "@/lib/contact";
import { cn } from "@/lib/utils";
import { CheckIcon } from "../ui/icons";

type Status =
  | { state: "idle" }
  | { state: "sending" }
  | { state: "sent" }
  | { state: "error"; message: string; field?: ContactField };

const label = "text-subtle font-mono text-[11px] tracking-wider uppercase";
const field =
  "border-border bg-bg text-fg placeholder:text-subtle focus:border-accent mt-2 w-full rounded-md border px-3.5 py-2.5 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-soft)]";

/** Sends straight to my inbox through /api/contact. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
      company: String(data.get("company") ?? ""),
      startedAt: startedAt.current,
    };

    const invalid = validateContact(payload);
    if (invalid) {
      setStatus({ state: "error", message: invalid.error, field: invalid.field });
      formRef.current?.querySelector<HTMLElement>(`[name="${invalid.field}"]`)?.focus();
      return;
    }

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await res.json()) as ContactResponse;
      if (body.ok) {
        setStatus({ state: "sent" });
        formRef.current?.reset();
      } else {
        setStatus({ state: "error", message: body.error, field: body.field });
      }
    } catch {
      setStatus({ state: "error", message: "Couldn't send right now. Please email me directly." });
    }
  }

  if (status.state === "sent") {
    return (
      <div role="status" className="flex flex-col items-start gap-3 py-6">
        <span className="bg-sun text-accent-fg inline-flex size-9 items-center justify-center rounded-full">
          <CheckIcon width={18} height={18} />
        </span>
        <p className="text-fg text-lg font-semibold">Message sent. Thank you!</p>
        <p className="text-muted text-sm">I&apos;ll get back to you within 24 hours.</p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="text-accent mt-2 cursor-pointer font-mono text-sm underline-offset-4 hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  const errorFor = (name: ContactField) =>
    status.state === "error" && status.field === name ? status.message : undefined;
  const sending = status.state === "sending";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={CONTACT_LIMITS.name}
            placeholder="Your name"
            aria-invalid={!!errorFor("name")}
            aria-describedby={errorFor("name") ? "contact-error" : undefined}
            className={cn(field, errorFor("name") && "border-red-500")}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className={label}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={CONTACT_LIMITS.email}
            placeholder="you@company.com"
            aria-invalid={!!errorFor("email")}
            aria-describedby={errorFor("email") ? "contact-error" : undefined}
            className={cn(field, errorFor("email") && "border-red-500")}
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className={label}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          maxLength={CONTACT_LIMITS.message}
          placeholder="Tell me about the role or project…"
          aria-invalid={!!errorFor("message")}
          aria-describedby={errorFor("message") ? "contact-error" : undefined}
          className={cn(field, "resize-y", errorFor("message") && "border-red-500")}
        />
      </div>

      {/* Honeypot: invisible to people, tempting for bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={sending}
          className="bg-sun text-accent-fg inline-flex cursor-pointer items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-60"
        >
          {sending ? "Sending…" : "Send message"}
        </button>
        <p id="contact-error" role="alert" className="text-sm text-red-500 dark:text-red-400">
          {status.state === "error" ? (
            <>
              {status.message}
              {status.field ? null : (
                <>
                  {" "}
                  <a href={mailHref} className="underline underline-offset-4">
                    {profile.email}
                  </a>
                </>
              )}
            </>
          ) : null}
        </p>
      </div>
    </form>
  );
}
