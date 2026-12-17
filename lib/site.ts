import { profile } from "@/data/profile";

/**
 * Public URL of the site. Set NEXT_PUBLIC_SITE_URL once you have a custom domain;
 * on Vercel it falls back to the production URL automatically.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const siteTitle = `${profile.name} — ${profile.role}`;
export const siteDescription = `${profile.role} from ${profile.location}. ${profile.intro}`;

/** Sections in page order. `label` is the nav text, `slug` the `// slug` label. */
export const sections = [
  { id: "about", label: "About", slug: "about" },
  { id: "experience", label: "Experience", slug: "experience" },
  { id: "work", label: "Work", slug: "work" },
  { id: "projects", label: "Projects", slug: "projects" },
  { id: "education", label: "Education", slug: "education" },
  { id: "skills", label: "Skills", slug: "skills" },
  { id: "contact", label: "Contact", slug: "contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

/** "01", "02", … based on page order */
export function sectionNumber(id: SectionId): string {
  return String(sections.findIndex((s) => s.id === id) + 1).padStart(2, "0");
}
