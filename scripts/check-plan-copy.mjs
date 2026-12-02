import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const LINES = [
  "Accelerate online FFL sales",
  "FFL Accelerator",
  "Webmaster Included",
  "$569/mo",
  "A single, all-in-one, managed ecommerce plan for FFLs, retailers, manufacturers, and brands. It includes hosting, site design, VIP support, POS integration (any POS), email automation, and analytics.",
  "We build, host, support, and promote your open source WooCommerce website to drive traffic and increase sales.",
  "Month to month. MSA at signup.",
  "A managed WooCommerce website for FFL dealers, on your domain.",
  "Custom website design",
  "Your custom domain",
  "Unlimited hosting",
  "Unlimited storage",
  "Unlimited bandwidth",
  "Unlimited products",
  "Unlimited orders",
  "DNS & Email Administration",
  "SMTP Mail Server",
  "Advanced Search & Filter",
  "FFL Cockpit license",
  "FFL Checkout license",
  "21 distributor catalogs",
  "20-minute inventory updates",
  "Automated dropshipping",
  "Integrations with 13 online marketplaces",
  "VIP Support for:",
  "WordPress",
  "WooCommerce",
  "Custom Theme",
  "All Other Plugins",
  "Free Email & Chat Support: One Hour Response Time",
  "Concierge Onboarding",
  "WordPress and plugin updates, plus backups",
  "Minor site updates as needed",
  "Up to 2 hours of other tech work a month ($250 value at $125/hour)",
  "API Based POS Integration:",
  "AIM Point of Sale",
  "MicroBiz POS",
  "Rapid Gun Systems",
  "Trident 1 POS",
  "Any other POS that works with WooCommerce",
  "Unlimited API Requests",
  "Unlimited Webhooks",
  "24×7 uptime monitoring",
  "Page speed optimization (EverCache)",
  "Shopping cart optimization (LiveCart)",
  "Advanced site monitoring (Uptime Robot)",
  "Cloudflare Web Rules (bot mitigation)",
  " Included: the $79/month version, at no added cost",
  "On-site email capture optimization",
  "Managed email marketing:",
  "Welcome",
  "Back In Stock",
  "Browse Abandonment",
  "Thank You for Purchase",
  "Abandoned Cart",
  "Google Analytics Admin",
  "On-site search",
  "Analytics monitoring across:",
  "Google Analytics",
  "Google Search Console",
  "GunSearchEngine.com",
  "Email & SMS",
  "GunSearchEngine.com Pro Included Free ($99/month)",
  "Premium hosting, backed by WP Engine's 99.95% uptime SLA",
];

const SECTION_IDS = [
  "store-hosting",
  "inventory-dropshipping",
  "marketplaces",
  "support",
  "pos",
  "performance-monitoring",
  "email-marketing",
  "analytics",
  "sla",
];

const FORBIDDEN = [
  "On-demand paid support ($125 per incident)",
  "Free email support (24-hour response)",
  "GunSearchAgent.com Pro",
  "GunSearchAgent",
  "GunSearchEngine",
  "Rapid Gun Systems",
  "Gun Runner",
  "Can I sell guns",
  "serialized firearm",
  "Unlimited hosting on WP Engine",
  "VIP support Monday through Friday",
  "On-site technical SEO",
  "Cloudflare DNS & CDN",
  "Corestore POS",
  "SLA with 99.95% uptime guarantee",
  "uptime guarantee",
  "uptime commitment",
];

// SEO-U23 part 4: uptime is credited only to WP Engine's 99.95% uptime SLA.
// These are checked on llms.txt and /lp/ too (whitespace-normalized,
// case-insensitive), since the FORBIDDEN loop below only reads / and /plan/.
// Paul's ruling (1:46 PM ET via Chief): these exact list items may carry the
// FORBIDDEN product and vendor names. Only these four rendered items are
// removed before the FORBIDDEN scan, so any other use of the names still fails.
const FORBIDDEN_EXEMPT = [
  "<li>Rapid Gun Systems</li>",
  "<li>GunSearchEngine.com</li>",
  "<li>GunSearchEngine.com Pro Included Free ($99/month)</li>",
  "<li>GunSearchEngine.com setup (free plan)</li>",
];

const UPTIME_FORBIDDEN = [
  "uptime guarantee",
  "uptime commitment",
  "99.99",
];

function decode(html) {
  return html
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) =>
      String.fromCharCode(parseInt(n, 16)),
    );
}

function load(rel) {
  return decode(readFileSync(resolve(root, rel), "utf8"));
}

const pages = ["dist/index.html", "dist/plan/index.html"];
const errors = [];

for (const rel of pages) {
  let html;
  try {
    html = load(rel);
  } catch {
    errors.push(`missing ${rel}`);
    continue;
  }
  for (const line of LINES) {
    if (!html.includes(line)) errors.push(`${rel} missing: ${line}`);
  }
  // Chief 1:50 PM ET: "FFL Firewall" links to fflfirewall.com; exactly one Firewall line.
  const fw = html.match(/<a [^>]*href="https:\/\/www\.fflfirewall\.com"[^>]*>FFL Firewall<\/a> Included: the \$79\/month version, at no added cost/g) || [];
  if (fw.length !== 1) errors.push(`${rel} expected exactly one linked FFL Firewall line, found ${fw.length}`);
  if ((html.match(/Included: the \$79\/month version, at no added cost/g) || []).length !== 1) errors.push(`${rel} has more than one Firewall line`);
  const scanned = FORBIDDEN_EXEMPT.reduce((h, e) => h.split(e).join(""), html);
  for (const line of FORBIDDEN) {
    if (scanned.includes(line)) errors.push(`${rel} still has dropped line: ${line}`);
  }
}

// SEO-U12: the three new pages carry none of the plan LINES, so they get
// the FORBIDDEN and uptime checks only (not the LINES check above).
const u12Pages = [
  "dist/ffl-website-migration/index.html",
  "dist/managed-ffl-website-hosting/index.html",
  "dist/ffl-software-home-based-business/index.html",
];
for (const rel of u12Pages) {
  let html;
  try {
    html = load(rel);
  } catch {
    errors.push(`missing ${rel}`);
    continue;
  }
  for (const line of FORBIDDEN) {
    if (html.includes(line)) errors.push(`${rel} still has dropped line: ${line}`);
  }
}

for (const rel of ["dist/llms.txt", "dist/lp/index.html", ...u12Pages]) {
  let text;
  try {
    text = load(rel).replace(/\s+/g, " ").toLowerCase();
  } catch {
    errors.push(`missing ${rel}`);
    continue;
  }
  for (const line of UPTIME_FORBIDDEN) {
    if (text.includes(line)) errors.push(`${rel} has uptime-promise wording: ${line}`);
  }
}

let plan = "";
try {
  plan = load("dist/plan/index.html");
} catch {
  plan = "";
}

for (const id of SECTION_IDS) {
  if (!plan.includes(`id="${id}"`)) {
    errors.push(`dist/plan/index.html missing section id="${id}"`);
  }
}

const inventory = plan.split('id="inventory-dropshipping"')[1]?.split("<section")[0] ?? "";
if (!inventory.includes("21 distributor catalogs")) {
  errors.push("inventory section missing 21 distributor catalogs");
}
if (/<ul[\s\S]*21 distributor catalogs[\s\S]*<ul/i.test(inventory)) {
  errors.push("21 distributor catalogs has a nested sub-list");
}

// Campaign doors: no /trends/ links. /plan/ has no /guides/ links. / has
// exactly one, the SEO-U23 (c) POS-card line to the slash-form guide URL.
const GUIDE_HREF = 'href="/guides/gun-store-software/"';
const doorPages = ["dist/index.html", "dist/plan/index.html"];
for (const rel of doorPages) {
  const raw = readFileSync(resolve(root, rel), "utf8");
  if (/href="[^"]*\/trends\//.test(raw)) {
    errors.push(`${rel} links to /trends/`);
  }
  const guides = raw.match(/href="[^"]*\/guides\/[^"]*"/g) || [];
  const allowed = rel === "dist/index.html" ? [GUIDE_HREF] : [];
  if (guides.length !== allowed.length || guides.some((h, i) => h !== allowed[i])) {
    errors.push(
      `${rel} guide links: expected ${JSON.stringify(allowed)}, found ${JSON.stringify(guides)}`,
    );
  }
}

const footer = "Coriolis, LLC · Greenville, SC · (279) 258-6771";
const trademark =
  "Google Analytics and Google Search Console are trademarks of Google LLC.";
for (const rel of [
  "dist/index.html",
  "dist/plan/index.html",
  "dist/contact/index.html",
  "dist/about/index.html",
  "dist/privacy/index.html",
]) {
  const text = load(rel).replace(/<[^>]+>/g, "");
  if (!text.includes(footer)) errors.push(`${rel} missing exact footer identity`);
  if (!text.includes(trademark)) errors.push(`${rel} missing trademark line`);
  if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i.test(text)) {
    errors.push(`${rel} prints an email address`);
  }
}

const planRaw = readFileSync(resolve(root, "dist/plan/index.html"), "utf8");
const talk = planRaw.match(/Talk to us/g) || [];
if (talk.length < 9) {
  errors.push(`dist/plan/index.html has ${talk.length} "Talk to us" buttons, expected 9`);
}

// SEO-U28: no street address anywhere in the built site.
{
  const { readdirSync, statSync } = await import("node:fs");
  const walk = (dir) =>
    readdirSync(dir).flatMap((name) => {
      const p = resolve(dir, name);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });
  for (const p of walk(resolve(root, "dist"))) {
    if (!/\.(html|txt|xml|json)$/.test(p)) continue;
    if (/brennan|29609/i.test(readFileSync(p, "utf8"))) {
      errors.push(`${p.slice(root.length + 1)} prints the street address`);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(
  `plan copy check passed (${LINES.length} lines on / and /plan/, ${SECTION_IDS.length} section ids)`,
);
