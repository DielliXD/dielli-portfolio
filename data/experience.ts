export type Experience = {
  role: string;
  company: string;
  /** One short line about what the company does */
  companyAbout: string;
  location: string;
  start: string;
  /** `null` means this is the current job (shows `HEAD -> current`) */
  end: string | null;
  bullets: readonly string[];
  tags: readonly string[];
};

/** Newest first. */
export const experience: readonly Experience[] = [
  {
    role: "Software Engineer (Full Stack / React Native)",
    company: "Mjellma Network",
    companyAbout:
      "Software agency in Prizren building web and mobile apps for local and international clients.",
    location: "Prizren, Kosovo",
    start: "Sep 2026",
    end: null,
    bullets: [
      "Lead the team building an enterprise CRM from scratch, from architecture to production, used daily by a client company's employees and customers for ordering and deliveries",
      "Built 20+ screens across three roles: a client portal (orders, material stock, users and sub-users), account-manager and admin dashboards, and employee management",
      "Shipped the React Native app to production on Android and iOS, with GPS tracking on Google Maps and location-based photo uploads",
      "Designed the REST API layer between the Vue.js frontend and the Laravel/PostgreSQL backend, tuned slow queries and cut image payloads with thumbnails and compression",
    ],
    tags: ["Vue.js", "TypeScript", "Tailwind CSS", "Laravel", "PostgreSQL", "React Native"],
  },
  {
    role: "Software Engineer",
    company: "Gjirafa Inc.",
    companyAbout:
      "One of the largest tech companies in the Balkans: e-commerce, media, travel and video products.",
    location: "Prishtina, Kosovo",
    start: "Oct 2025",
    end: "May 2026",
    bullets: [
      "Shipped features to production across Gjirafa's e-commerce and travel products and international client publications, on web (Vue.js/Nuxt 3) and mobile (React Native)",
      "Built real-time article engagement (reactions, nested comments, sharing) end to end, from UI to API integration, used on multiple client publications",
      "Built a reusable component library (login, comments, share, T&C) following atomic design, shared across products",
      "Integrated Shopify catalogs with dynamic filtering, set up GA/GTM analytics and GDPR cookie consent, and improved Core Web Vitals",
    ],
    tags: ["React", "React Native", "Vue.js", "Nuxt 3", "TypeScript", "Tailwind"],
  },
  {
    role: "Junior Full-stack Developer",
    company: "Makerspace Innovation Center",
    companyAbout:
      "Innovation center in Prizren running a competitive full-stack program with real client projects.",
    location: "Prizren, Kosovo",
    start: "Oct 2023",
    end: "Aug 2025",
    bullets: [
      "Delivered 4+ production web applications for clients with Angular and React",
      "Made page loads 3x faster through code splitting, lazy loading, image optimization and caching",
      "Designed and integrated REST APIs behind a shared fetch layer with consistent error handling and data mapping",
    ],
    tags: ["Angular", "React", "TypeScript", "REST APIs"],
  },
];
