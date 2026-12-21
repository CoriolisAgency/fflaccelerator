import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const APEX = ["coriolisagency", "gunsearchengine", "gunsearchagent"].map(
  (host) => `${host}.com`,
);
const CLIENT_HOSTS = [
  "store.therangeinmckinney.com",
  "robinsonarmament.com",
  "downrangechico.com",
  "reynoldsranchandfarm.com",
  "freedomfirstammo.com",
  "crownridgebarrelworks.com",
  "smokinggunstore.com",
  "frontlinefirearmsco.com",
  "firstlightguns.com",
  "usarparts.com",
  "eeandarms.com",
];
const MARKET_HOSTS = [
  "gunbroker.com",
  "ammoseek.com",
  "gun.deals",
  "wikiarms.com",
  "ammobuy.com",
  "armsagora.com",
  "gunammo.deals",
  "ammobrowser.com",
  "gunmade.com",
  "caliberking.com",
  "bulletscout.com",
  "guns.com",
  "bulletblaster.com",
];

/**
 * Scoped allow-list. Empty since FFLA-L6 (Chief 2026-10-16, Gads ad-blocker
 * fix): the homepage proof link now points to on-site /about/, so every file,
 * including the homepage, is fully banned from linking to the agency.
 */
const ALLOWED = [];

/** GSE observe embed is banned. FX-04: public copy no longer names GunSearchEngine.com. */
const GSE_EMBED_SRC = "https://www.gunsearchengine.com/embed.js";
const GSE_EMBED_KEY = "pk_live_87fae3f0e1b11b555706fd4216fe44fa";

/** FX-04 follow-up: no outbound fflfirewall.com href on the ad doors. */
const FIREWALL_DOOR_FILES = new Set([
  "index.html",
  "plan/index.html",
  "lp/index.html",
]);

function isRedirectStub(content) {
  const title = /<title>([\s\S]*?)<\/title>/i.exec(content)?.[1] ?? "";
  return title.trim().startsWith("Redirecting");
}

function bannedGseEmbed(name, content) {
  if (!/\.html$/i.test(name.replace(/\\/g, "/"))) return [];
  if (isRedirectStub(content)) return [];
  const hits = [];
  if (/gunsearchengine\.com\/embed\.js/i.test(content)) {
    hits.push(`${name}: gunsearchengine.com/embed.js is banned`);
  }
  if (content.includes(GSE_EMBED_KEY)) {
    hits.push(`${name}: GSE embed site key is banned`);
  }
  return hits;
}

function bannedFirewallHref(name, content) {
  const rel = distName(name);
  if (!FIREWALL_DOOR_FILES.has(rel)) return [];
  const hits = [];
  for (const value of attrValues(content)) {
    if (hostRe("fflfirewall.com").test(value)) {
      hits.push(`${name}: fflfirewall.com in href/src/action (${value.slice(0, 120)})`);
    }
  }
  return hits;
}

const TEXT_EXT = new Set([".html", ".xml", ".txt", ".json", ".js", ".css"]);

function hostRe(host) {
  return new RegExp(
    `(^|[^a-z0-9-])${host.replace(/\./g, "\\.")}([^a-z0-9-]|$)`,
    "i",
  );
}

function isUrlContext(content, index) {
  const before = content.slice(Math.max(0, index - 160), index);
  if (/(?:href|src|action|formaction|poster)\s*=\s*["'][^"']*$/i.test(before)) {
    return true;
  }
  if (/https?:\/\/[^\s"'<>]*$/i.test(before)) return true;
  if (/(?:^|[\s"'=(])\/\/[^\s"'<>]*$/i.test(before)) return true;
  if (/url\(\s*['"]?[^\s"'()]*$/i.test(before)) return true;
  return false;
}

function attrValues(content) {
  const values = [];
  const re =
    /\b(?:href|src|action|formaction)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi;
  let match;
  while ((match = re.exec(content))) {
    values.push(match[1] ?? match[2] ?? match[3] ?? "");
  }
  return values;
}

export function scanText(name, content) {
  const hits = [];
  for (const host of APEX) {
    const re = new RegExp(host.replace(/\./g, "\\."), "gi");
    let match;
    while ((match = re.exec(content))) {
      const inUrl = isUrlContext(content, match.index);
      hits.push(`${name}: ${host}${inUrl ? " in a URL" : ""}`);
    }
  }
  for (const value of attrValues(content)) {
    for (const host of [...CLIENT_HOSTS, ...MARKET_HOSTS]) {
      if (hostRe(host).test(value)) {
        hits.push(`${name}: ${host} in href/src/action (${value.slice(0, 120)})`);
      }
    }
  }
  const emailRe =
    /[a-z0-9._%+-]+@([a-z0-9.-]+\.[a-z]{2,})/gi;
  const bannedDomains = [...APEX, ...CLIENT_HOSTS];
  let email;
  while ((email = emailRe.exec(content))) {
    const domain = email[1].toLowerCase();
    if (
      bannedDomains.some(
        (host) => domain === host || domain.endsWith(`.${host}`),
      )
    ) {
      hits.push(`${name}: email on a banned domain (${email[0]})`);
    }
  }
  return hits;
}

/** Normalize a dist-relative name ("dist/index.html", "index.html") for ALLOWED. */
function distName(name) {
  return name.replace(/\\/g, "/").replace(/^dist\//, "");
}

/**
 * Scan with the scoped allow-list. Returns hits; a missing or duplicated
 * allowed link is a hit too.
 */
export function scanFile(name, content) {
  const rel = distName(name);
  const allowed = ALLOWED.filter((entry) => entry.file === rel);
  if (allowed.length === 0) return scanText(name, content);
  const hits = [];
  let text = content;
  for (const entry of allowed) {
    const needle = `href="${entry.href}"`;
    const count = text.split(needle).length - 1;
    if (count !== 1) {
      hits.push(`${name}: expected exactly 1 allowed ${needle}, found ${count}`);
    }
    text = text.split(needle).join('href=""');
  }
  return [...hits, ...scanText(name, text)];
}

function selfTest() {
  const agency = APEX[0];
  const gse = APEX[1];
  const gsa = APEX[2];
  const mustFail = [
    `<a href="https://www.${agency}/ecommerce">x</a>`,
    `plain ${agency} in text`,
    `<a href="https://${MARKET_HOSTS[0]}/item">x</a>`,
    `<a href="https://${CLIENT_HOSTS[0]}/">x</a>`,
    `support@${agency}`,
    `<a href="https://${gsa}">x</a>`,
    `https://www.${gse}/betsy-live`,
    "GunSearchEngine.com Pro is included.",
    "analytics (Google Analytics, Google Search Console, GunSearchEngine.com, and email/SMS).",
    `/x https://www.${agency}/ecommerce 301`,
    `<script src="${GSE_EMBED_SRC}" data-site-key="${GSE_EMBED_KEY}" data-mode="observe" async></script>`,
  ];
  const mustPass = [
    "Coriolis, LLC. Greenville, SC.",
    '<a href="/contact/">Start FFL Accelerator</a>',
    "(279) 258-6771",
    "GunBroker.com, AmmoSeek.com, Gun.Deals",
    '<a href="/plan/#inventory-dropshipping">Catalogs</a>',
    "analytics (Google Analytics, Google Search Console, and email/SMS).",
    "FFL Firewall Included: the $79/month version, at no added cost",
  ];
  const errors = [];
  mustFail.forEach((sample, i) => {
    const hits = scanText(`fail-${i}`, sample);
    if (hits.length === 0) errors.push(`self-test expected failure: ${sample}`);
  });
  mustPass.forEach((sample, i) => {
    const hits = scanText(`pass-${i}`, sample);
    if (hits.length) errors.push(`self-test expected pass: ${sample} -> ${hits.join("; ")}`);
  });
  // FFLA-L6: the old homepage agency proof link now fails everywhere.
  const proof = `<a class="x" href="https://www.${agency}/about" target="_blank" rel="noopener">About Coriolis, LLC</a>`;
  const fileCases = [
    { name: "dist/index.html", text: `<p>${proof}</p>`, pass: false },
    { name: "dist/lp/index.html", text: `<p>${proof}</p>`, pass: false },
    { name: "dist/plan/index.html", text: `<p>${proof}</p>`, pass: false },
    { name: "dist/index.html", text: `<p>${proof}</p><p>${proof}</p>`, pass: false },
    { name: "dist/index.html", text: "<p>no link</p>", pass: true },
    {
      name: "dist/index.html",
      text: `<p>${proof}</p><a href="https://www.${agency}/ecommerce">x</a>`,
      pass: false,
    },
    { name: "dist/index.html", text: `<p>${proof}</p> plain ${agency} in text`, pass: false },
    { name: "dist/index.html", text: `<p>${proof}</p> support@${agency}`, pass: false },
    {
      name: "dist/index.html",
      text: `<p>${proof}</p><script src="${GSE_EMBED_SRC}" data-site-key="${GSE_EMBED_KEY}" data-mode="observe" async></script>`,
      pass: false,
    },
    {
      name: "dist/lp/index.html",
      text: `<script src="${GSE_EMBED_SRC}" async></script>`,
      pass: false,
    },
    {
      name: "dist/lp/index.html",
      text: `<a href="${GSE_EMBED_SRC}">x</a>`,
      pass: false,
    },
    {
      name: "dist/index.html",
      text: "<p>no link</p>",
      pass: true,
    },
    {
      name: "dist/index.html",
      text: '<a href="https://www.fflfirewall.com">FFL Firewall</a>',
      pass: false,
    },
    {
      name: "dist/plan/index.html",
      text: '<a href="https://fflfirewall.com">FFL Firewall</a>',
      pass: false,
    },
    {
      name: "dist/lp/index.html",
      text: '<a href="https://www.fflfirewall.com">FFL Firewall</a>',
      pass: false,
    },
    {
      name: "dist/index.html",
      text: "<p>FFL Firewall Included: the $79/month version, at no added cost</p>",
      pass: true,
    },
    {
      name: "dist/about/index.html",
      text: '<a href="https://www.fflfirewall.com">FFL Firewall</a>',
      pass: true,
    },
  ];
  fileCases.forEach((c, i) => {
    const hits = [
      ...scanFile(c.name, c.text),
      ...bannedGseEmbed(c.name, c.text),
      ...bannedFirewallHref(c.name, c.text),
    ];
    if (c.pass && hits.length) {
      errors.push(`self-test expected pass (file case ${i}): ${hits.join("; ")}`);
    }
    if (!c.pass && hits.length === 0) {
      errors.push(`self-test expected failure (file case ${i}): ${c.name}`);
    }
  });
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
  }
  console.log("banned-link self-test passed");
}

function walk(dir, out = []) {
  let entries = [];
  try {
    entries = readdirSync(dir);
  } catch {
    return out;
  }
  for (const name of entries) {
    const path = join(dir, name);
    const st = statSync(path);
    if (st.isDirectory()) walk(path, out);
    else out.push(path);
  }
  return out;
}

function shouldScan(path) {
  if (path.endsWith("/_redirects") || path.endsWith("\\_redirects")) return true;
  const dot = path.lastIndexOf(".");
  if (dot === -1) return false;
  return TEXT_EXT.has(path.slice(dot).toLowerCase());
}

selfTest();

const dist = resolve(root, "dist");
let distEntries = [];
try {
  distEntries = walk(dist);
} catch {
  console.error("dist/ is missing. Run astro build first.");
  process.exit(1);
}
const files = distEntries.filter(shouldScan);
const vercel = resolve(root, "vercel.json");
const extra = [];
try {
  extra.push(vercel);
} catch {
  /* missing */
}

if (files.length === 0) {
  console.error("dist/ has no scannable files. Run astro build first.");
  process.exit(1);
}

const hits = [];
for (const file of [...files, ...extra]) {
  const text = readFileSync(file, "utf8");
  const rel = file.startsWith(root) ? file.slice(root.length + 1) : file;
  hits.push(...scanFile(rel, text));
  if (file.startsWith(dist)) {
    hits.push(...bannedGseEmbed(rel, text));
    hits.push(...bannedFirewallHref(rel, text));
  }
}

if (hits.length) {
  console.error(hits.join("\n"));
  process.exit(1);
}

console.log(`banned-link gate passed (${files.length} dist files + vercel.json)`);
