import { mailHref, profile } from "@/data/profile";
import { sections } from "@/lib/site";
import { ExternalLink, FieldLabel } from "../ui/primitives";
import { SunMark } from "../ui/sun-mark";
import { OpenTerminalButton } from "../command/terminal-drawer";
import { BackToTop } from "./back-to-top";

const link = "text-muted hover:text-accent focus-visible:text-accent text-sm transition-colors";

const footerButton =
  "inline-flex items-center border-border-strong text-muted hover:border-accent hover:text-accent focus-visible:text-accent rounded-md border px-3 py-1.5 font-mono text-xs transition-colors";

export function Footer() {
  return (
    <footer className="border-border bg-footer border-t">
      <div className="mx-auto w-full max-w-[1100px] px-4 pt-12 pb-8 sm:px-8 sm:pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-8">
          <div>
            <p className="text-fg flex items-center gap-2 font-semibold">
              <SunMark className="text-sun" />
              {profile.name}
            </p>
            <p className="text-muted mt-3 max-w-xs text-sm">
              Software engineer building full-stack web and mobile apps for production.
            </p>
            <p className="text-subtle mt-3 font-mono text-xs">© 2026</p>
          </div>

          <nav aria-label="Footer">
            <FieldLabel>Index</FieldLabel>
            <ul className="mt-3 space-y-2">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className={link}>
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <FieldLabel>Elsewhere</FieldLabel>
            <ul className="mt-3 space-y-2">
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
              <li>
                <a href={profile.cv} download className={link}>
                  CV <span aria-hidden="true">↓</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end lg:text-right">
            <p className="text-subtle font-mono text-xs leading-relaxed">
              Built with Next.js + Tailwind
              <br />
              Set in Inter &amp; JetBrains Mono
              <br />
              Hosted on Vercel
            </p>
            <div className="flex flex-wrap gap-2 lg:justify-end">
              <OpenTerminalButton className={`${footerButton} max-md:hidden`} />
              <BackToTop className={footerButton} />
            </div>
          </div>
        </div>

        <p className="border-border text-subtle mt-10 border-t pt-6 font-mono text-xs">
          Dielli = the sun <span aria-hidden="true">☀</span> · Prizren, Kosovo
        </p>
      </div>
    </footer>
  );
}
