/** Builds the email you receive when someone uses the contact form. Server only. */

type Message = { name: string; email: string; message: string; sentAt?: Date };

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatDate(d: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Belgrade", // Kosovo time (CET/CEST)
  }).format(d);
}

export function contactEmailSubject({ name }: Message): string {
  return `New message from ${name} · Portfolio`;
}

/** Plain-text version for email apps that don't show HTML. */
export function contactEmailText({ name, email, message, sentAt = new Date() }: Message): string {
  return [
    "New message from your portfolio",
    "",
    `From:  ${name}`,
    `Email: ${email}`,
    `Date:  ${formatDate(sentAt)}`,
    "",
    "Message:",
    message,
    "",
    "—",
    "Just hit Reply to answer them directly.",
  ].join("\n");
}

/** HTML version: tables and inline styles, so it looks right in Gmail, Outlook and Apple Mail. */
export function contactEmailHtml({ name, email, message, sentAt = new Date() }: Message): string {
  const n = escapeHtml(name);
  const e = escapeHtml(email);
  const body = escapeHtml(message).replace(/\r?\n/g, "<br>");
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent("Re: your message")}`;
  const font =
    "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
  const mono = "ui-monospace,SFMono-Regular,Menlo,Consolas,monospace";

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>New message from ${n}</title>
</head>
<body style="margin:0;padding:0;background:#f4f1ec;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(message.slice(0, 120))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ec;padding:32px 16px;">
  <tr><td align="center">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e7e1d8;">
      <tr><td style="height:4px;background:#f59e0b;font-size:0;line-height:0;">&nbsp;</td></tr>
      <tr><td style="padding:28px 32px 8px;font-family:${font};">
        <p style="margin:0;font-family:${mono};font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#b45309;">☀ dielli.dev · contact form</p>
        <h1 style="margin:10px 0 0;font-size:22px;line-height:1.3;color:#1c1917;font-weight:700;">New message from ${n}</h1>
      </td></tr>
      <tr><td style="padding:16px 32px 0;font-family:${font};">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;color:#44403c;">
          <tr>
            <td style="padding:6px 0;width:64px;color:#a8a29e;">From</td>
            <td style="padding:6px 0;color:#1c1917;font-weight:600;">${n}</td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#a8a29e;">Email</td>
            <td style="padding:6px 0;"><a href="mailto:${e}" style="color:#b45309;text-decoration:none;">${e}</a></td>
          </tr>
          <tr>
            <td style="padding:6px 0;color:#a8a29e;">Date</td>
            <td style="padding:6px 0;">${formatDate(sentAt)}</td>
          </tr>
        </table>
      </td></tr>
      <tr><td style="padding:20px 32px 0;font-family:${font};">
        <div style="background:#faf8f5;border:1px solid #eee8df;border-left:3px solid #f59e0b;border-radius:8px;padding:18px 20px;font-size:15px;line-height:1.65;color:#1c1917;">${body}</div>
      </td></tr>
      <tr><td style="padding:24px 32px 28px;font-family:${font};">
        <a href="${replyHref}" style="display:inline-block;background:#f59e0b;color:#1c1917;font-weight:700;font-size:14px;text-decoration:none;padding:11px 20px;border-radius:8px;">Reply to ${n}</a>
      </td></tr>
      <tr><td style="padding:16px 32px;border-top:1px solid #f0ebe3;font-family:${font};font-size:12px;color:#a8a29e;">
        Sent from the contact form on your portfolio. You can also just hit Reply.
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}
