/**
 * Captures homepage screenshots of the featured production products.
 *
 *   npm run screenshots           # featured products only
 *   npm run screenshots -- --all  # every product in data/projects.ts
 *
 * Saves public/projects/<slug>.jpg (1440x900) and writes blur placeholders to
 * lib/screenshots.generated.json, which the site reads at build time.
 *
 * Cookies are never accepted: if a consent banner offers "reject"/"decline",
 * that is clicked; otherwise the banner is left as is.
 *
 * First run: `npx playwright install chromium`
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium, type Page } from "playwright";
import sharp from "sharp";
import { featuredShipped, shipped, type ShippedProduct } from "../data/projects";

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "public", "projects");
const META_FILE = path.join(ROOT, "lib", "screenshots.generated.json");
const VIEWPORT = { width: 1440, height: 900 };

type Meta = Record<string, { width: number; height: number; blurDataURL: string }>;

const REJECT_LABELS =
  /^(reject all|reject|decline|decline all|deny|only necessary|necessary only|refuse|refuser|tout refuser|continuer sans accepter|refuzo|refuzo të gjitha|mohoj|mohoji të gjitha)$/i;

/** Banners often appear late, so poll for a few seconds. Matches visible text, not just <button>. */
async function rejectCookies(page: Page): Promise<boolean> {
  const deadline = Date.now() + 5000;
  while (Date.now() < deadline) {
    for (const frame of page.frames()) {
      const target = frame.getByText(REJECT_LABELS).first();
      try {
        if (await target.isVisible()) {
          await target.click({ timeout: 2000 });
          await page.waitForTimeout(800);
          return true;
        }
      } catch {
        /* frame detached or element moved — keep polling */
      }
    }
    await page.waitForTimeout(250);
  }
  return false;
}

async function capture(page: Page, product: ShippedProduct, meta: Meta): Promise<boolean> {
  const file = path.join(OUT_DIR, `${product.slug}.jpg`);
  try {
    await page.goto(product.url, { waitUntil: "load", timeout: 45_000 });
    await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {});
    await page.waitForTimeout(1500); // let lazy images, fonts and consent banners settle
    const rejected = await rejectCookies(page);

    const buffer = await page.screenshot({ type: "jpeg", quality: 80 });
    await writeFile(file, buffer);

    const blur = await sharp(buffer).resize(16, 10).jpeg({ quality: 50 }).toBuffer();
    meta[product.slug] = {
      ...VIEWPORT,
      blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
    };
    console.log(
      `✓ ${product.name.padEnd(20)} → public/projects/${product.slug}.jpg${rejected ? "  (cookies rejected)" : ""}`,
    );
    return true;
  } catch (error) {
    console.error(`✗ ${product.name}: ${(error as Error).message.split("\n")[0]}`);
    return false;
  }
}

async function main() {
  const products = process.argv.includes("--all") ? shipped : featuredShipped;
  await mkdir(OUT_DIR, { recursive: true });

  let meta: Meta = {};
  try {
    meta = JSON.parse(await readFile(META_FILE, "utf8")) as Meta;
  } catch {
    /* first run */
  }

  const browser = await chromium.launch();
  const context = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 1 });
  const page = await context.newPage();

  let failed = 0;
  for (const product of products) {
    if (!(await capture(page, product, meta))) failed++;
  }

  await browser.close();
  await writeFile(META_FILE, `${JSON.stringify(meta, null, 2)}\n`);
  console.log(`\nDone: ${products.length - failed}/${products.length} screenshots.`);
  if (failed) process.exitCode = 1;
}

void main();
