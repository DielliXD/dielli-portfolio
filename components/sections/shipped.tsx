import { featuredShipped, otherShipped } from "@/data/projects";
import { ArrowUpRightIcon } from "../ui/icons";
import { LiveStatusProvider, StatusIndicator } from "../ui/live-status";
import { ExternalLink, FieldLabel, Section, TagList } from "../ui/primitives";
import { SunlightCard, SunlightGlare } from "../work/sunlight-card";
import { ProjectScreenshot } from "../ui/project-screenshot";
import { Reveal } from "../ui/reveal";

const liveLink =
  "tap-target inline-flex w-fit items-center gap-1 font-mono text-sm text-accent underline-offset-4 hover:underline";

export function Shipped() {
  return (
    <Section
      id="work"
      title="Production work"
      intro="Live products I contributed to as a Software Engineer at Gjirafa, used by real people every day."
    >
      <LiveStatusProvider>
        <ul className="grid gap-5 md:grid-cols-2">
          {featuredShipped.map((p) => (
            <li key={p.slug}>
              <Reveal className="h-full">
                <SunlightCard className="h-full">
                  <article className="glow-card border-border bg-surface flex h-full flex-col overflow-hidden rounded-lg border">
                    <SunlightGlare>
                      <ProjectScreenshot slug={p.slug} name={p.name} url={p.url} />
                    </SunlightGlare>
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <h3 className="text-fg text-lg font-semibold">{p.name}</h3>
                      <p className="text-muted mt-1 flex h-4 items-center gap-2 font-mono text-xs">
                        Production
                        <span aria-hidden="true" className="text-subtle">
                          ·
                        </span>
                        <StatusIndicator slug={p.slug} />
                      </p>
                      <p className="text-muted mt-3 text-sm">{p.description}</p>

                      <dl className="mt-5 flex-1 space-y-4">
                        <div>
                          <dt>
                            <FieldLabel>Role</FieldLabel>
                          </dt>
                          <dd className="text-fg mt-1 text-sm">{p.role}</dd>
                        </div>
                        <div>
                          <dt>
                            <FieldLabel>What I built</FieldLabel>
                          </dt>
                          <dd className="text-fg mt-1 text-sm">{p.whatIBuilt}</dd>
                        </div>
                        <div>
                          <dt>
                            <FieldLabel>Stack</FieldLabel>
                          </dt>
                          <dd className="mt-2">
                            <TagList tags={p.tags} />
                          </dd>
                        </div>
                      </dl>

                      <ExternalLink
                        href={p.url}
                        aria-label={`Visit ${p.name} live (opens in a new tab)`}
                        className={`${liveLink} mt-6`}
                      >
                        Live
                        <ArrowUpRightIcon width={14} height={14} />
                      </ExternalLink>
                    </div>
                  </article>
                </SunlightCard>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10">
          <FieldLabel className="mb-3">Also contributed to</FieldLabel>
          <ul className="divide-border border-border bg-surface divide-y rounded-lg border">
            {otherShipped.map((p) => (
              <li
                key={p.slug}
                className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5"
              >
                <div className="min-w-0">
                  <h3 className="text-fg font-medium">{p.name}</h3>
                  <StatusIndicator slug={p.slug} className="mt-1" />
                  <p className="text-muted mt-1 text-sm">{p.description}</p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-4">
                  <TagList tags={p.tags} />
                  <ExternalLink
                    href={p.url}
                    aria-label={`Visit ${p.name} live (opens in a new tab)`}
                    className={liveLink}
                  >
                    Live
                    <ArrowUpRightIcon width={14} height={14} />
                  </ExternalLink>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </LiveStatusProvider>
    </Section>
  );
}
