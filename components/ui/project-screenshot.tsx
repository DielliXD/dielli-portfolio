import Image from "next/image";
import screenshots from "@/lib/screenshots.generated.json";

type ScreenshotMeta = { width: number; height: number; blurDataURL: string };
const meta = screenshots as Record<string, ScreenshotMeta | undefined>;

type Props = { slug: string; name: string; url: string };

/** Screenshot in a minimal browser frame. Falls back to a placeholder if not generated yet. */
export function ProjectScreenshot({ slug, name, url }: Props) {
  const shot = meta[slug];
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div className="border-border bg-surface-2 overflow-hidden border-b">
      <div className="border-border flex items-center gap-2 border-b px-3 py-2">
        <span aria-hidden="true" className="flex gap-1">
          <span className="bg-border-strong size-2 rounded-full" />
          <span className="bg-border-strong size-2 rounded-full" />
          <span className="bg-border-strong size-2 rounded-full" />
        </span>
        <span className="text-subtle truncate font-mono text-[11px]">{host}</span>
      </div>
      <div className="relative aspect-[16/10]">
        {shot ? (
          <Image
            src={`/projects/${slug}.jpg`}
            alt={`Screenshot of the ${name} homepage`}
            fill
            sizes="(min-width: 1100px) 520px, (min-width: 768px) 50vw, 100vw"
            placeholder="blur"
            blurDataURL={shot.blurDataURL}
            className="object-cover object-top"
          />
        ) : (
          <div className="text-subtle flex h-full items-center justify-center font-mono text-xs">
            {`// screenshot: run \`npm run screenshots\``}
          </div>
        )}
      </div>
    </div>
  );
}
