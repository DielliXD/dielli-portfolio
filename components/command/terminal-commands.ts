import { certifications, education, recognition } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { clientProject, shipped, sideProjects } from "@/data/projects";
import { skills } from "@/data/skills";

export type OutputKind = "output" | "error" | "accent";
export type OutputLine = { kind: OutputKind; text: string };

export type TerminalContext = {
  toggleTheme: () => string;
  openUrl: (url: string) => void;
  downloadCv: () => void;
};

export type CommandResult = { lines: OutputLine[]; clear?: boolean };

const out = (text: string): OutputLine => ({ kind: "output", text });
const ok = (text: string): OutputLine => ({ kind: "accent", text });
const err = (text: string): OutputLine => ({ kind: "error", text });

const SUN_ASCII = [
  "      \\   |   /",
  "    '-. .---. .-'",
  "  --=  (  ●  )  =--",
  "    .-' '---' '-.",
  "      /   |   \\",
  "",
];

const help: ReadonlyArray<readonly [string, string]> = [
  ["whoami", "who is this?"],
  ["about", "short bio"],
  ["experience", "work history"],
  ["shipped", "production work at Gjirafa"],
  ["projects", "client project & side projects"],
  ["education", "degree, recognition, certifications"],
  ["skills", "tech stack"],
  ["contact", "how to reach me"],
  ["cv", "download my CV"],
  ["github", "open GitHub"],
  ["linkedin", "open LinkedIn"],
  ["theme", "sunrise / sunset (toggle theme)"],
  ["sun", "what's in a name?"],
  ["clear", "clear the terminal"],
  ["help", "show this list"],
];

export const commandNames = help.map(([name]) => name);

export function runCommand(raw: string, ctx: TerminalContext): CommandResult {
  const input = raw.trim().replace(/\s+/g, " ");
  const normalized = input.toLowerCase();
  if (!input) return { lines: [] };

  if (normalized === "sudo hire dielli") {
    return {
      lines: [
        out("[sudo] password for recruiter: ********"),
        ok("Permission granted. Sending offer…"),
        out(`just kidding 😄 email me: ${profile.email}`),
      ],
    };
  }
  if (normalized.startsWith("sudo")) {
    return { lines: [err("visitor is not in the sudoers file. This incident will be reported.")] };
  }

  switch (normalized) {
    case "help":
      return {
        lines: [
          out("Available commands:"),
          ...help.map(([name, desc]) => out(`  ${name.padEnd(12)}${desc}`)),
          out(""),
          out("Psst… try `sudo hire dielli`."),
        ],
      };
    case "whoami":
      return { lines: [ok(profile.name), out(`${profile.role} · ${profile.location}`)] };
    case "about":
      return { lines: profile.summary.map(out) };
    case "experience":
      return {
        lines: experience.map((job) =>
          out(`• ${job.role} @ ${job.company}  (${job.start} – ${job.end ?? "Present"})`),
        ),
      };
    case "shipped":
    case "work":
      return {
        lines: [
          out("Contributed to at Gjirafa:"),
          ...shipped.map((p) => out(`  • ${p.name.padEnd(20)}${p.url}`)),
        ],
      };
    case "projects":
      return {
        lines: [
          ok(`Client project: ${clientProject.name} [${clientProject.status}]`),
          out(`  ${clientProject.description}`),
          out(""),
          out("Side projects:"),
          ...sideProjects.map((p) => out(`  • ${p.name} [${p.status}] — ${p.description}`)),
        ],
      };
    case "education":
      return {
        lines: [
          ...education.map((d) => ok(`${d.title} — ${d.school}${d.years ? ` (${d.years})` : ""}`)),
          out(""),
          out("Recognition:"),
          ...recognition.map((r) => out(`  • ${r.title} — ${r.year}`)),
          out(""),
          out("Certifications:"),
          ...certifications.map((c) => out(`  • ${c.title} — ${c.issuer}, ${c.date}`)),
        ],
      };
    case "skills":
      return {
        lines: Object.entries(skills).map(([group, items]) =>
          out(`${group.padEnd(10)} ${items.join(", ")}`),
        ),
      };
    case "contact":
      return {
        lines: [
          out(`email     ${profile.email}`),
          out(`phone     ${profile.phone}`),
          out(`linkedin  ${profile.linkedin}`),
          out(`github    ${profile.github}`),
        ],
      };
    case "cv":
      ctx.downloadCv();
      return { lines: [ok("Downloading Dielli-Baldedaj-CV.pdf…")] };
    case "github":
      ctx.openUrl(profile.github);
      return { lines: [ok("Opening GitHub in a new tab…")] };
    case "linkedin":
      ctx.openUrl(profile.linkedin);
      return { lines: [ok("Opening LinkedIn in a new tab…")] };
    case "theme":
      return { lines: [ok(ctx.toggleTheme() === "light" ? "☀ sunrise" : "☾ sunset")] };
    case "sun":
      return { lines: [...SUN_ASCII.map(out), ok("Dielli = the sun. Nice to meet you.")] };
    case "clear":
      return { lines: [], clear: true };
    default:
      return { lines: [err(`command not found: ${input.split(" ")[0]}. Type 'help'.`)] };
  }
}
