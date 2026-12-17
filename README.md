# dielli.dev

Personal portfolio of **Dielli Baldedaj**, Software Engineer · Full-stack & Mobile.
Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. Fully static, no backend.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

| Command             | What it does                    |
| ------------------- | ------------------------------- |
| `npm run build`     | Production build                |
| `npm run start`     | Serve the production build      |
| `npm run lint`      | ESLint                          |
| `npm run format`    | Format everything with Prettier |
| `npm run typecheck` | TypeScript check                |

## Edit content (`/data`)

All text lives in typed files. You don't need to touch any component.

| File                 | What's in it                                                              |
| -------------------- | ------------------------------------------------------------------------- |
| `data/profile.ts`    | Name, contact links, hero intro, stats, info panel, "Open to work", About |
| `data/experience.ts` | Jobs, newest first. `end: null` marks the current job (`HEAD -> current`) |
| `data/projects.ts`   | `featuredShipped`, `otherShipped`, `clientProject`, `sideProjects`        |
| `data/education.ts`  | Degree, recognition, certifications, references                           |
| `data/skills.ts`     | The `package.json` skills card                                            |

Client project: `clientProject` is the large card at the top of Projects. Fill in `liveUrl` to show the
"Live site" button, and add `public/projects/psych-booking.jpg` to show a screenshot (the image area
is hidden until the file exists). Side projects: switch `status` to `"completed"` when one is finished.

The terminal commands read from the same data. Their text is in
`components/command/terminal-commands.ts`.

## Your CV

Your CV lives at **`public/Dielli-Baldedaj-CV.pdf`**. To update it, replace the file (keep the same filename,
or update `cv` in `data/profile.ts`).

## Contact form (messages to your inbox)

The form in Contact posts to `app/api/contact/route.ts`, which emails you through [Resend](https://resend.com)
(free tier: 100 emails/day).

1. Create a Resend account with the email you want messages to arrive at.
2. In Resend → **API Keys**, create a key.
3. Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (your Resend account email).
4. Restart `npm run dev`. On Vercel, add the same two variables under **Settings → Environment Variables** and redeploy.

Each message arrives with the visitor's address as *Reply-To*, so you can just hit Reply.
Without the variables, the form shows "The form isn't set up yet" and links your email instead.
Spam protection: a hidden honeypot field, a minimum fill time and a per-IP rate limit (5 per 10 minutes).

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. On [vercel.com/new](https://vercel.com/new), import the repo. No settings needed: Vercel detects Next.js.
3. Optional: when you add a custom domain, set the env var `NEXT_PUBLIC_SITE_URL=https://your-domain.com`
   so canonical URLs, the sitemap and Open Graph links use it. Without it, the Vercel production URL is used.

## Project structure

```
app/          layout, page, globals.css, icon/OG images, sitemap, robots
components/
  layout/     Navbar, Footer, ThemeToggle, Providers, ConsoleGreeting
  sections/   Hero, About, Experience, Shipped, Projects, Skills, Contact
  command/    CommandPalette (Ctrl/⌘ K), Terminal, terminal-commands
  work/       SunlightCard, CursorLight (hover light on cards and page)
  ui/         Section, CodeWindow, TagList, code tokens, Reveal, Toast, icons
data/         all editable content
lib/          site config, theme store, hooks, utils, OG renderer
public/       CV PDF
```

## Product screenshots

The featured cards in **Production work** use screenshots in `public/projects/<slug>.jpg`.
To refresh them (uses Playwright, rejects cookie banners when it can):

```bash
npx playwright install chromium   # first time only
npm run screenshots               # featured products
npm run screenshots -- --all      # every product
```

The script also writes blur placeholders to `lib/screenshots.generated.json`.

## Live status

`app/api/status/route.ts` pings every product URL in `data/projects.ts` (HEAD, falling back to GET,
5s timeout) and caches the result for 60 seconds. The Production work cards show
`● online`, `○ checking…` or `○ offline` (the response time is in the tooltip). If the API fails, the cards just show "offline";
nothing else on the page depends on it.

## Sunlight

- **Cards:** `components/work/sunlight-card.tsx` (`<SunlightCard>`, `soft` for half intensity) puts a warm
  glow under the cursor inside a card. The diagonal glare (`<SunlightGlare>`) is only on the production
  screenshots.
- **Page:** `components/work/cursor-light.tsx` is the single pointer listener for all of it. It sets
  `--mx`/`--my` once per frame and shows a soft 500px light that only brightens the background grid.

Desktop only; off on touch devices and with `prefers-reduced-motion`. Styles are in `app/globals.css`.
