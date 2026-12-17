import { skills } from "@/data/skills";
import { Line, P, StrArray, Key } from "../ui/code";
import { CodeWindow, Section } from "../ui/primitives";
import { Reveal } from "../ui/reveal";
import { SunlightCard } from "../work/sunlight-card";

export function Skills() {
  const groups = Object.entries(skills);

  return (
    <Section
      id="skills"

      title="Skills"
      intro="The tools I reach for, by area. No progress bars — just what I actually use."
    >
      <Reveal>
        <SunlightCard soft className="max-w-3xl">
          <CodeWindow title="package.json">
            <code className="block">
              <Line>
                <P>{"{"}</P>
              </Line>
              <Line indent={1}>
                <Key quoted>dependencies</Key>
                <P>{": {"}</P>
              </Line>
              {groups.map(([name, items], i) => (
                <StrArray
                  key={name}
                  name={name}
                  items={items}
                  indent={2}
                  quotedKey
                  trailingComma={i < groups.length - 1}
                />
              ))}
              <Line indent={1}>
                <P>{"}"}</P>
              </Line>
              <Line>
                <P>{"}"}</P>
              </Line>
            </code>
          </CodeWindow>
        </SunlightCard>
      </Reveal>
    </Section>
  );
}
