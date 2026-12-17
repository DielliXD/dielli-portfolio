/** Rendered as `package.json` → "dependencies". Keys become the JSON keys. */
export const skills = {
  frontend: ["React", "Next.js", "Vue.js", "Angular", "TypeScript", "Tailwind CSS"],
  mobile: ["React Native (Expo)"],
  backend: ["Node.js", "NestJS", "PHP / Laravel", ".NET", "REST APIs"],
  databases: ["MySQL", "MongoDB", "PostgreSQL (Supabase)"],
  testing: ["Cypress", "Playwright", "Vitest"],
  ai: ["Claude / Claude Code", "Cursor", "ChatGPT", "Prompt engineering"],
  tools: ["Git", "Docker", "Azure DevOps", "Vite"],
} as const satisfies Record<string, readonly string[]>;
