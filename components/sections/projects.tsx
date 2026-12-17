import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { clientProject, sideProjects, type ProjectStatus, type SideProject } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ArrowUpRightIcon, GitHubIcon } from "../ui/icons";
import { ExternalLink, FieldLabel, Section, TagList } from "../ui/primitives";
import { Reveal } from "../ui/reveal";
import { SunlightCard } from "../work/sunlight-card";

const linkClass =
  "tap-target text-accent inline-flex w-fit items-center gap-2 font-mono text-sm underline-offset-4 hover:underline";

/** Status: filled sun dot = completed, hollow ring = still in development */
function StatusBadge({ status }: { status: ProjectStatus }) {
  const done = status === "completed";
  return (
    <span className="text-muted inline-flex items-center gap-1.5 font-mono text-xs">
      <span
        aria-hidden="true"
        className={cn("size-2 rounded-full", done ? "bg-sun" : "border-sun border-[1.5px]")}
      />
      {done ? "Completed" : "In development"}
    </span>
  );
}

function RepoLink({ name, href }: { name: string; href: string }) {
  return (
    <ExternalLink
      href={href}
      aria-label={`${name} on GitHub (opens in a new tab)`}
      className={linkClass}
    >
      <GitHubIcon width={15} height={15} />
      View code
    </ExternalLink>
  );
}

/** The screenshot area only shows once public/projects/<slug>.jpg exists. */
function hasScreenshot(slug: string): boolean {
  return existsSync(path.join(process.cwd(), "public", "projects", `${slug}.jpg`));
}

function ClientProjectCard() {
  const p = clientProject;
  const screenshot = hasScreenshot(p.slug);

  return (
    <SunlightCard soft>
      <article className="glow-card border-border bg-surface overflow-hidden rounded-lg border">
        {screenshot ? (
          <div className="border-border bg-surface-2 relative aspect-[16/8] border-b">
            <Image
              src={`/projects/${p.slug}.jpg`}
              alt={`Screenshot of ${p.name}`}
              fill
              sizes="(min-width: 1100px) 1036px, 100vw"
              className="object-cover object-top"
            />
          </div>
        ) : null}

        <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
          <div className="flex flex-col">
            <p className="text-subtle font-mono text-xs tracking-wider uppercase">{p.label}</p>
            <h3 className="text-fg mt-2 text-2xl font-semibold sm:text-3xl">{p.name}</h3>
            <p className="text-muted mt-2 inline-flex items-center gap-2 font-mono text-xs">
              <span aria-hidden="true" className="bg-sun-400 size-2 rounded-full" />
              {p.status}
            </p>
            <p className="text-muted mt-4">{p.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-5 lg:mt-auto lg:pt-6">
              <RepoLink name={p.name} href={p.github} />
              {p.liveUrl ? (
                <ExternalLink
                  href={p.liveUrl}
                  aria-label={`${p.name} live site (opens in a new tab)`}
                  className={linkClass}
                >
                  Live site
                  <ArrowUpRightIcon width={14} height={14} />
                </ExternalLink>
              ) : null}
            </div>
          </div>

          <dl className="lg:border-border space-y-4 lg:border-l lg:pl-10">
            <div>
              <dt>
                <FieldLabel>Role</FieldLabel>
              </dt>
              <dd className="text-fg mt-1 text-sm">{p.role}</dd>
            </div>
            <div>
              <dt>
                <FieldLabel>Problem</FieldLabel>
              </dt>
              <dd className="text-fg mt-1 text-sm">{p.problem}</dd>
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
        </div>
      </article>
    </SunlightCard>
  );
}

function SideProjectCard({ project }: { project: SideProject }) {
  return (
    <SunlightCard soft className="h-full">
      <article className="glow-card border-border bg-surface flex h-full flex-col rounded-lg border p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="text-fg text-lg font-semibold">{project.name}</h4>
          <StatusBadge status={project.status} />
        </div>
        <p className="text-muted mt-2 flex-1 text-sm">{project.description}</p>
        <TagList tags={project.tags} className="mt-4" />
        <div className="mt-5">
          <RepoLink name={project.name} href={project.github} />
        </div>
      </article>
    </SunlightCard>
  );
}

const subheading = "text-fg text-lg font-semibold tracking-tight sm:text-xl";

export function Projects() {
  return (
    <Section id="projects" title="Projects">
      <Reveal>
        <ClientProjectCard />
      </Reveal>

      <div aria-labelledby="side-projects-heading" role="group" className="mt-14">
        <h3 id="side-projects-heading" className={subheading}>
          Side projects
        </h3>
        <p className="text-muted mt-2 max-w-2xl">
          Things I build on my own time, including testing and QA automation.
        </p>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {sideProjects.map((project) => (
            <li key={project.name}>
              <Reveal className="h-full">
                <SideProjectCard project={project} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
