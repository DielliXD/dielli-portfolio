import { profile } from "@/data/profile";
import { Key, Kw, Line, P, Str, StrArray } from "../ui/code";
import { CodeWindow, Section } from "../ui/primitives";
import { Reveal } from "../ui/reveal";
import { SunlightCard } from "../work/sunlight-card";

export function About() {
  const entries = profile.about;

  return (
    <Section id="about" title="Who I am">
      <div className="grid items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <Reveal>
          <SunlightCard soft>
            <CodeWindow title="about.ts">
              <code className="block">
                <Line>
                  <Kw>const</Kw> <span className="text-fg">{profile.handle}</span> <P>=</P>{" "}
                  <P>{"{"}</P>
                </Line>
                {entries.map(([key, value]) =>
                  typeof value === "string" ? (
                    <Line key={key} indent={1}>
                      <Key>{key}</Key>
                      <P>: </P>
                      <Str>{value}</Str>
                      <P>,</P>
                    </Line>
                  ) : (
                    <StrArray key={key} name={key} items={value} indent={1} />
                  ),
                )}
                <Line>
                  <P>{"};"}</P>
                </Line>
              </code>
            </CodeWindow>
          </SunlightCard>
        </Reveal>

        <Reveal delay={0.08} className="text-muted space-y-5 text-base leading-relaxed sm:text-lg">
          {profile.summary.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
