/* ---------------------------------------------------------------------------
 * Production work — live products I contributed to at Gjirafa.
 * Wording stays honest: "contributed to", never "built".
 * `slug` is also the screenshot filename: public/projects/<slug>.jpg
 * (generate them with `npm run screenshots`).
 * ------------------------------------------------------------------------ */

export type ShippedProduct = {
  slug: string;
  name: string;
  url: string;
  description: string;
  tags: readonly string[];
};

export type FeaturedProduct = ShippedProduct & {
  role: string;
  /** Your real contribution, 1–2 sentences. */
  whatIBuilt: string;
};

export const featuredShipped: readonly FeaturedProduct[] = [
  {
    slug: "gjirafa50",
    name: "Gjirafa50",
    url: "https://gjirafa50.com/",
    description: "E-commerce store for electronics and tech products.",
    role: "Software Engineer",
    // TODO: write your real contribution
    whatIBuilt:
      "Built shared UI components, set up GA/GTM analytics and GDPR cookie consent, and improved Core Web Vitals.",
    tags: ["Vue.js", "Nuxt 3", "TypeScript"],
  },
  {
    slug: "gjirafamall",
    name: "GjirafaMall",
    url: "https://gjirafamall.com/",
    description: "Online marketplace with products from many sellers.",
    role: "Software Engineer",
    // TODO: write your real contribution
    whatIBuilt:
      "Built reusable login and T&C components, and integrated analytics with cookie consent.",
    tags: ["Vue.js", "Nuxt 3", "TypeScript"],
  },
  {
    slug: "atlantico",
    name: "Atlantico",
    url: "https://atlantico.fr/",
    description: "French news and opinion publication, on the web and as a mobile app.",
    role: "Software Engineer · Web & Mobile",
    whatIBuilt:
      "Built most of the core functionality and UI updates, on both the web app and the React Native mobile app.",
    // Web: Vue.js + TypeScript · App: React Native (JavaScript)
    tags: ["Vue.js", "TypeScript", "React Native", "JavaScript"],
  },
  {
    slug: "gjirafa-travel",
    name: "Gjirafa Travel",
    url: "https://travel.gjirafa.com/sq",
    description: "Bus ticket booking across the Balkans and Europe, plus travel eSIMs.",
    role: "Software Engineer",
    // TODO: write your real contribution
    whatIBuilt: "Built UI features and shared components across the ticket booking flow.",
    tags: ["Vue.js", "Nuxt 3", "TypeScript"],
  },
];

// TODO: double-check the tags per product
export const otherShipped: readonly ShippedProduct[] = [
  {
    slug: "metroquadrado",
    name: "Metroquadrado",
    url: "https://metroquadrado.com/",
    description:
      "Brazilian real estate news site from the Brazil Journal network, where I did the final full-site review before launch, the site-wide optimization and pixel-perfect UI polish.",
    tags: ["Vue.js", "Nuxt 3", "Tailwind"],
  },
  {
    slug: "world-visualized",
    name: "World Visualized",
    url: "https://worldvisualized.com/",
    description:
      "Publication that explains the world through maps and data. I built its article engagement (reactions, nested comments and sharing) and set up analytics with GA/GTM.",
    tags: ["Vue.js", "Nuxt 3", "Tailwind"],
  },
  {
    slug: "the-world-in-maps",
    name: "The World in Maps",
    url: "https://theworldinmaps.co/",
    description:
      "Sister site of World Visualized, with map-based stories about geography, politics and data. Runs the same article engagement and GA/GTM analytics I built.",
    tags: ["Vue.js", "Nuxt 3", "Tailwind"],
  },
  {
    slug: "onedecision",
    name: "OneDecision",
    url: "https://onedecision.com/",
    description:
      "Geopolitics podcast and analysis platform covering security, politics and diplomacy, with written analysis, podcast episodes featuring foreign-policy experts, reader accounts and an email newsletter.",
    tags: ["Vue.js", "Nuxt 3", "Tailwind"],
  },
  {
    slug: "global-south-world",
    name: "Global South World",
    url: "https://www.globalsouthworld.com/",
    description:
      "News publication covering politics, business and culture across the Global South.",
    tags: ["Vue.js", "Nuxt 3", "Tailwind"],
  },
];

export const shipped: readonly ShippedProduct[] = [...featuredShipped, ...otherShipped];

/* ---------------------------------------------------------------------------
 * Client project: real work for a client, shown as a large card at the top of
 * the Projects section. Screenshot: public/projects/<slug>.jpg (optional).
 * ------------------------------------------------------------------------ */

export type ClientProject = {
  slug: string;
  name: string;
  label: string;
  status: string;
  description: string;
  role: string;
  problem: string;
  tags: readonly string[];
  github: string;
  /** Leave empty to hide the "Live site" button */
  liveUrl: string;
};

export const clientProject: ClientProject = {
  slug: "psych-booking",
  name: "Psych-booking",
  label: "Client project",
  status: "In development · launching soon",
  description:
    "Official website and booking platform for a psychologist offering online sessions. Patients book sessions through a step-by-step booking wizard, manage their appointments from their own account and message the psychologist, in Albanian and English. Staff manage bookings, patients and availability from an admin panel.",
  role: "Solo developer — product, design, frontend, backend and database",
  problem:
    "Sessions were held online over Google Meet, but there was no official website and every booking was arranged by hand. The psychologist needed a professional site where patients can book and manage online sessions themselves, in two languages.",
  tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "i18n"],
  github: "https://github.com/DielliXD/psych-booking",
  liveUrl: "", // TODO: add the live URL when the site launches
};

/* ---------------------------------------------------------------------------
 * Side projects.
 * ------------------------------------------------------------------------ */

export type ProjectStatus = "in-development" | "completed";

export type SideProject = {
  name: string;
  description: string;
  tags: readonly string[];
  status: ProjectStatus;
  github: string;
};

export const sideProjects: readonly SideProject[] = [
  {
    name: "BookFinder",
    description:
      "Book discovery app: browse by genre, search by title or author, book details via the Open Library API.",
    tags: ["Angular", "TypeScript", "RxJS"],
    status: "completed",
    github: "https://github.com/DielliXD/BookFinder",
  },
  {
    name: "E2E Automation with Cypress",
    description:
      "End-to-end test suite for the ParaBank demo bank covering registration, login and admin settings, with Page Objects and Faker test data.",
    tags: ["Cypress", "JavaScript"],
    status: "completed",
    github: "https://github.com/DielliXD/E2E-Automation-with-Cypress",
  },
  {
    name: "Shopware QA Automation",
    description:
      "End-to-end Playwright test of the Shopware 6 storefront's guest checkout, built with Page Objects.",
    tags: ["Playwright", "TypeScript"],
    status: "completed",
    github: "https://github.com/DielliXD/shopware-QA-automation",
  },
  {
    name: "Angular Unit Testing",
    description:
      "Angular 17 app with standalone components and Tailwind, unit tested with Jasmine and Karma.",
    tags: ["Angular", "Jasmine", "Karma"],
    status: "completed",
    github: "https://github.com/DielliXD/Unit-Testing",
  },
];
