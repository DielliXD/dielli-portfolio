import type { ComponentProps, ReactNode } from "react";
import { sectionNumber, sections, type SectionId } from "@/lib/site";
import { cn } from "@/lib/utils";

/** External link: always new tab + safe rel. */
export function ExternalLink({ className, children, ...props }: ComponentProps<"a">) {
  return (
    <a target="_blank" rel="noopener noreferrer" className={className} {...props}>
      {children}
    </a>
  );
}

type SectionProps = {
  id: SectionId;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  /** Extra classes for the content area under the title bar */
  bodyClassName?: string;
};

/** Section wrapper with the `01 // label` + heading pattern. */
export function Section({ id, title, intro, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  const slug = sections.find((s) => s.id === id)?.slug ?? id;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("mx-auto w-full max-w-[1100px] px-4 py-14 sm:px-8 sm:py-20", className)}
    >
      <header className="mb-8 sm:mb-10">
        <p className="text-subtle font-mono text-xs sm:text-sm">
          <SectionDot number={sectionNumber(id)} label={slug} />
        </p>
        <h2
          id={headingId}
          className="text-fg mt-2 text-2xl font-semibold tracking-tight sm:text-3xl"
        >
          {title}
        </h2>
        {intro ? <p className="text-muted mt-3 max-w-2xl">{intro}</p> : null}
      </header>
      {children}
    </section>
  );
}

/** `01 ● about` — the dot is a tiny sun in the accent colour. */
export function SectionDot({ number, label }: { number?: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      {number ? <span className="text-muted">{number}</span> : null}
      <span aria-hidden="true" className="bg-sun size-1.5 rounded-full" />
      <span>{label}</span>
    </span>
  );
}

export function TagList({ tags, className }: { tags: readonly string[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Technologies">
      {tags.map((tag) => (
        <li
          key={tag}
          className="border-border bg-surface-2 text-muted rounded border px-2 py-0.5 font-mono text-xs"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}

/** Small uppercase monospace label, e.g. ROLE / STACK */
export function FieldLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-subtle font-mono text-[11px] tracking-wider uppercase", className)}>
      {children}
    </p>
  );
}

type CodeWindowProps = {
  title: string;
  children: ReactNode;
  /** Shown on the right of the title bar */
  actions?: ReactNode;
  className?: string;
  /** Extra classes for the content area under the title bar */
  bodyClassName?: string;
};

/** Editor-style card: traffic-light dots + file tab. */
export function CodeWindow({
  title,
  children,
  className,
  bodyClassName,
  actions,
}: CodeWindowProps) {
  return (
    <figure
      className={cn(
        "border-border bg-surface overflow-hidden rounded-lg border shadow-sm",
        className,
      )}
    >
      <figcaption className="border-border bg-surface-2 flex items-center gap-3 border-b px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="bg-border-strong size-2.5 rounded-full" />
          <span className="bg-border-strong size-2.5 rounded-full" />
          <span className="bg-border-strong size-2.5 rounded-full" />
        </span>
        <span className="text-muted font-mono text-xs">{title}</span>
        {actions ? <span className="ml-auto flex items-center gap-3">{actions}</span> : null}
      </figcaption>
      <div
        className={cn("p-4 font-mono text-[13px] leading-relaxed sm:p-6 sm:text-sm", bodyClassName)}
      >
        {children}
      </div>
    </figure>
  );
}

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "border-border bg-surface-2 text-muted rounded border px-1.5 py-0.5 font-mono text-[11px]",
        className,
      )}
    >
      {children}
    </kbd>
  );
}
