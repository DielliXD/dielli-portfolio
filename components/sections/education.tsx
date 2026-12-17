import { certifications, education, recognition } from "@/data/education";
import { FieldLabel, Section } from "../ui/primitives";
import { Reveal } from "../ui/reveal";

const card = "rounded-lg border border-border bg-surface p-5 sm:p-6";

export function Education() {
  return (
    <Section id="education" title="Education & recognition">
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className={card}>
          <FieldLabel>Education</FieldLabel>
          <ul className="mt-3 space-y-3">
            {education.map((d) => (
              <li key={d.title}>
                <h3 className="text-fg font-semibold">{d.title}</h3>
                <p className="text-muted text-sm">
                  {d.school} · {d.location}
                </p>
                {d.years ? <p className="text-subtle mt-1 font-mono text-xs">{d.years}</p> : null}
              </li>
            ))}
          </ul>

          <FieldLabel className="mt-7">Recognition</FieldLabel>
          <ul className="mt-3 space-y-3">
            {recognition.map((r) => (
              <li key={r.title} className="flex gap-4 text-sm">
                <span className="text-subtle w-10 shrink-0 font-mono text-xs leading-5">
                  {r.year}
                </span>
                <span className="text-fg">{r.title}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className={card}>
          <FieldLabel>Certifications</FieldLabel>
          <ul className="mt-3 space-y-4">
            {certifications.map((c) => (
              <li key={c.title}>
                <h3 className="text-fg text-sm font-semibold">{c.title}</h3>
                <p className="text-muted text-sm">{c.issuer}</p>
                <p className="text-subtle mt-0.5 font-mono text-xs">{c.date}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
