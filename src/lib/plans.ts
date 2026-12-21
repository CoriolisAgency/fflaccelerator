export type FeatureLine =
  | string
  | { label: string; items: readonly string[] }
  /** A line whose first words link out. Renders as <a>link</a>rest. */
  | { link: string; href: string; rest: string };

export interface FeatureGroup {
  /** Section id on /plan/. One id per group, matching the social plan. */
  id: string;
  title: string;
  lede?: string;
  features: readonly FeatureLine[];
}

export const PLAN = {
  eyebrow: "Accelerate online FFL sales",
  name: "FFL Accelerator",
  badge: "Webmaster Included",
  priceLabel: "$569/mo",
  description:
    "A single, all-in-one, managed ecommerce plan for FFLs, retailers, manufacturers, and brands. It includes hosting, site design, VIP support, POS integration (any POS), email automation, and analytics.",
  stack:
    "We build, host, support, and promote your open source WooCommerce website to drive traffic and increase sales.",
  pull: "Month to month. MSA at signup.",
  includes:
    "Everything in the lower plans, plus the FFL Accelerator features.",
  /** /lp/ only. No 2A. OPS-4 keyword match. */
  lpLead:
    "Ecommerce software for FFL dealers: your store, 21 distributor catalogs, unlimited orders, and FFL Checkout, managed for you.",
  lpBody:
    "A single, all-in-one, managed ecommerce plan. It includes hosting, site design, VIP support, POS integration (any POS), email automation, and analytics.",
} as const;

/** Plain-text marketplace names. Never render these as links. */
export const MARKETPLACE_NAMES = [
  "GunBroker.com",
  "AmmoSeek.com",
  "Gun.Deals",
  "WikiArms.com",
  "AmmoBuy.com",
  "ArmsAgora.com",
  "GunAmmo.deals",
  "AmmoBrowser.com",
  "GunMade.com",
  "CaliberKing.com",
  "BulletScout.com",
  "Guns.com",
  "BulletBlaster.com",
] as const;

if (MARKETPLACE_NAMES.length !== 13) {
  throw new Error(
    `Expected 13 marketplace names, found ${MARKETPLACE_NAMES.length}`,
  );
}

/** Cumulative card lines. Superseded support lines are omitted. */
export const GROUPS: readonly FeatureGroup[] = [
  {
    id: "store-hosting",
    title: "Store and hosting",
    lede: "Your domain, your pages, your hosting.",
    features: [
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
    ],
  },
  {
    id: "inventory-dropshipping",
    title: "Inventory and dropshipping",
    features: [
      "FFL Cockpit license",
      "FFL Checkout license",
      "21 distributor catalogs",
      "20-minute inventory updates",
      "Automated dropshipping",
    ],
  },
  {
    id: "marketplaces",
    title: "Marketplaces",
    features: [
      {
        label: "Marketplace Integrations:",
        items: MARKETPLACE_NAMES,
      },
    ],
  },
  {
    id: "support",
    title: "Support",
    features: [
      "Webmaster Included",
      {
        label: "VIP Support for:",
        items: [
          "WordPress",
          "WooCommerce",
          "Custom Theme",
          "All Other Plugins",
        ],
      },
      "Free Email & Chat Support: One Hour Response Time",
      "Concierge Onboarding",
      "WordPress and plugin updates, plus backups",
      "Minor site updates as needed",
      "Up to 2 hours of other tech work a month ($250 value at $125/hour)",
    ],
  },
  {
    id: "pos",
    title: "POS",
    features: [
      {
        label: "API Based POS Integration:",
        items: [
          "AIM Point of Sale",
          "MicroBiz POS",
          "Rapid Gun Systems",
          "Trident 1 POS",
          "Any other POS that works with WooCommerce",
        ],
      },
      "Unlimited API Requests",
      "Unlimited Webhooks",
    ],
  },
  {
    id: "performance-monitoring",
    title: "Performance and monitoring",
    features: [
      "24×7 uptime monitoring",
      "Page speed optimization (EverCache)",
      "Shopping cart optimization (LiveCart)",
      "Advanced site monitoring (Uptime Robot)",
      "Cloudflare Web Rules (bot mitigation)",
      {
        link: "FFL Firewall",
        href: "https://www.fflfirewall.com",
        rest: " Included: the $79/month version, at no added cost",
      },
    ],
  },
  {
    id: "email-marketing",
    title: "Email marketing",
    features: [
      "On-site email capture optimization",
      {
        label: "Managed email marketing:",
        items: [
          "Welcome",
          "Back In Stock",
          "Browse Abandonment",
          "Thank You for Purchase",
          "Abandoned Cart",
        ],
      },
    ],
  },
  {
    id: "analytics",
    title: "Analytics",
    features: [
      "Google Analytics Admin",
      "On-site search",
      {
        label: "Analytics monitoring across:",
        items: [
          "Google Analytics",
          "Google Search Console",
          "On-site search reports",
          "Email & SMS",
        ],
      },
      "On-site search reports Pro included at no added cost ($99/month value)",
    ],
  },
  {
    id: "sla",
    title: "SLA",
    features: ["Premium hosting, backed by WP Engine's 99.95% uptime SLA"],
  },
];

export const SETUP = [
  {
    id: "basic" as const,
    name: "Basic Setup",
    price: 500,
    hook: "Branded Online Storefront",
    features: [
      "WooCommerce Installation",
      "WooCommerce Configuration",
      "WooCommerce Custom Theme",
      "Custom Homepage Design",
      "Design Review and Revisions",
      "Advanced Search, Sort, and Filtering",
      "Pricing, Taxes, and Shipping Setup",
      "FFL Cockpit License & Configuration",
      "FFL Checkout License & Configuration",
      "Payment Gateway Installation",
      "Email Capture Implementation",
      "On-site search reports setup",
      "DNS Configuration (Launch)",
      "Additional custom pages $125 each",
    ],
  },
  {
    id: "retail" as const,
    name: "Retail Setup",
    price: 2500,
    hook: "Full Custom Website",
    features: [
      "Everything in Basic Setup",
      "Advanced Theme Customization & Content",
      "Up to ten (10) custom pages",
      "Unlimited revisions",
      "Complete Email Marketing Setup",
      "Email/CRM Platform Integration",
      "Custom Email Brand Kit",
      "Custom Email Template",
      "Welcome Email Series",
      "Abandoned Cart Series",
      "Back-In-Stock Notifications",
      "Email Deliverability Optimization",
      "Google Analytics Optimization",
    ],
  },
];

export const SWITCH_STEPS = [
  "Keep your domain. We build the new WooCommerce store on it before you give notice.",
  "Move the catalog you care about (your stock, the distributor feeds, or both) and redirect the pages that already rank.",
  "Turn on FFL Checkout, payments, and tax. Buy a mixed cart yourself and make sure it clears.",
  "Connect the register only if you want the counter and the site to share inventory.",
  "Point the domain. You leave with the site.",
] as const;

export function featureText(line: FeatureLine): string[] {
  if (typeof line === "string") return [line];
  if ("link" in line) return [line.link + line.rest];
  return [line.label, ...line.items];
}
