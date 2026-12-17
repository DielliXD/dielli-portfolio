export type AboutValue = string | readonly string[];

export type Profile = {
  name: string;
  handle: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  /** Path of the CV inside /public */
  cv: string;
  /** One-line intro shown under the hero */
  intro: string;
  /** Plain-text paragraphs shown in the About section */
  summary: readonly string[];
  /** Key/value pairs rendered as the `about.ts` code card */
  about: ReadonlyArray<readonly [key: string, value: AboutValue]>;
};

export const profile = {
  name: "Dielli Baldedaj",
  handle: "dielli",
  role: "Software Engineer · Full-stack & Mobile",
  location: "Kosovo",
  email: "diellibaldedaj@gmail.com",
  phone: "+383 44 226 233",
  github: "https://github.com/DielliXD",
  linkedin: "https://www.linkedin.com/in/dielli-baldedaj-165747235/",
  cv: "/Dielli-Baldedaj-CV.pdf",
  intro: "I build production web and mobile apps with React, Next.js, React Native and Node.js.",
  summary: [
    "I like owning a feature end to end: understanding the problem, shaping the API and shipping a fast, polished UI on web and mobile.",
    "Most of what I build runs in production for real users, so I care about performance, clean code a team can build on, and clear communication along the way.",
  ],
  about: [
    ["role", "Software Engineer · Full-stack & Mobile"],
    ["location", "Kosovo"],
    ["experience", "3+ years"],
    ["education", "BSc Computer Science"],
    [
      "focus",
      [
        "React / Next.js",
        "React Native",
        "Vue.js",
        "Node.js / NestJS",
        "PHP / Laravel",
      ],
    ],
    ["currently", "Leading the team behind an enterprise CRM & mobile apps at Mjellma Network"],
  ],
} as const satisfies Profile;

/** `+383 44 226 233` → `+38344226233` for tel: links */
export const phoneHref = `tel:${profile.phone.replace(/\s+/g, "")}`;
export const mailHref = `mailto:${profile.email}`;

/** Monospace stats row under the hero intro */
export const heroStats: readonly string[] = ["3+ years", "10+ production products"];

/** Set to false to hide the "Open to work" badge */
export const openToWork = true;

/** Shown under the email in the Contact section */
export const contactNotes = {
  availability: "Based in Prizren, Kosovo (CET) · Open to remote and on-site roles",
  replyTime: "I usually reply within 24 hours.",
} as const;

/** Info panel next to the hero (below the buttons on mobile) */
export const heroInfo: ReadonlyArray<{ label: string; value: string; detail?: string }> = [
  { label: "Based in", value: "Prizren, Kosovo" },
  {
    label: "Currently",
    value: "Mjellma Network",
    detail: "Software Engineer (Full Stack / React Native)",
  },
  { label: "Previously", value: "Gjirafa", detail: "Software Engineer" },
];
