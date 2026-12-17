import { experience } from "@/data/experience";
import { cn, fakeHash } from "@/lib/utils";
import { Section, TagList } from "../ui/primitives";
import { Reveal } from "../ui/reveal";
import { SunMark } from "../ui/sun-mark";

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="border-border relative space-y-10 border-l pl-6 sm:pl-10">
        {experience.map((job, i) => {
          const current = job.end === null;
          const hash = fakeHash(`${job.company}-${job.start}`);
          return (
            <li key={`${job.company}-${job.start}`} className="relative">
              {current ? (
                // The current job is a small glowing sun
                <span
                  aria-hidden="true"
                  className="bg-bg text-sun absolute top-0.5 -left-[calc(1.5rem+9.5px)] flex size-5 items-center justify-center rounded-full sm:-left-[calc(2.5rem+9.5px)]"
                >
                  <SunMark width={18} height={18} className="drop-shadow-[0_0_6px_var(--sun)]" />
                </span>
              ) : (
                <span
                  aria-hidden="true"
                  className={cn(
                    "ring-bg bg-border-strong absolute top-1.5 -left-[calc(1.5rem+5px)] size-2.5 rounded-full ring-4 sm:-left-[calc(2.5rem+5px)]",
                  )}
                />
              )}
              <Reveal delay={i * 0.05}>
                <p className="font-mono text-sm">
                  <span className="text-warn">commit {hash}</span>
                  {current ? (
                    <span className="text-muted">
                      {" ("}
                      <span className="text-accent font-semibold">HEAD -&gt; current</span>
                      {")"}
                    </span>
                  ) : null}
                </p>
                <h3 className="text-fg mt-2 text-lg font-semibold sm:text-xl">
                  {job.role} <span className="text-subtle">@</span> {job.company}
                </h3>
                <p className="text-subtle mt-1 font-mono text-xs sm:text-sm">
                  <time>{job.start}</time> – {current ? "Present" : <time>{job.end}</time>} ·{" "}
                  {job.location}
                </p>
                <p className="text-muted mt-2 text-sm italic">{job.companyAbout}</p>
                <ul className="text-muted mt-4 space-y-2">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span aria-hidden="true" className="text-subtle font-mono">
                        +
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <TagList tags={job.tags} className="mt-4" />
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
