export interface FaqItem {
  q: string;
  a: string;
}

export const FAQ_HOME: FaqItem[] = [
  {
    q: "What is FFL Accelerator?",
    a: "A managed WooCommerce website for FFL dealers. We build WooCommerce on your domain, connect catalogs and checkout, and run the shop with you. The site is yours.",
  },
  {
    q: "What do I pay to start?",
    a: "Setup is $500 one-time for a branded online storefront, or $2,500 one-time for a full custom website. Then $569/mo.",
  },
  {
    q: "Can I sell distributor catalog items I do not stock?",
    a: "Yes. You can sell distributor catalog items you do not stock. FFL Cockpit streams 21 distributor catalogs, and FFL Checkout sends each transfer order to the receiving dealer the buyer picks. You can still sell what you already have on the shelf. This is not legal advice. We do not run your 4473, NICS, or records.",
  },
  {
    q: "I already have a register. Do I throw it out?",
    a: "No. Bring the register you already run. We connect it when you want the floor and the site in sync.",
  },
  {
    q: "I'm on a hosted catalog platform. Can you replace the site without going dark?",
    a: "Yes. We build WooCommerce on your domain first, move what ranks, test a live cart, then cut DNS. Do not give notice until the new store is ready.",
  },
  {
    q: "Do I own it?",
    a: "Yes. It is WordPress. Cancel and the site goes with you.",
  },
  {
    q: "What if I need a lower tier?",
    a: "FFL Accelerator includes everything in the lower plans. This site is that offer.",
  },
];

export const FAQ_PLAN: FaqItem[] = [
  {
    q: "What do I get that a template site does not?",
    a: "The website. Your domain, your pages, your checkout. If you leave, you take it.",
  },
  {
    q: "Can I sell distributor catalog items I do not stock?",
    a: "Yes. You can sell distributor catalog items you do not stock. FFL Cockpit streams 21 distributor catalogs, and FFL Checkout sends each transfer order to the receiving dealer the buyer picks. You can still sell what you already have on the shelf. This is not legal advice. We do not run your 4473, NICS, or records.",
  },
  {
    q: "I want a smaller offer.",
    a: "This page is FFL Accelerator at $569/mo. It includes everything in the lower plans.",
  },
  {
    q: "How do I start?",
    a: "Use the contact form. We look at the store you have, pick the $500 or $2,500 setup, and build on your domain before you give anyone notice.",
  },
];

export const FAQ_GUIDE: FaqItem[] = [
  {
    q: "What is FFL software?",
    a: "It is three jobs sold under one name. Records software keeps your bound book. A register runs the counter. A website sells online. They are usually separate products.",
  },
  {
    q: "What is the best FFL software?",
    a: "The best one for each job. Pick records software for accuracy, a register your staff likes, and a website you own on your own domain. FFL Accelerator only does the website.",
  },
  {
    q: "Do I need a new register to get a new website?",
    a: "No. Keep the register you already run. FFL Accelerator connects to it by API if you want the counter and the site to share inventory.",
  },
  {
    q: "Does FFL Accelerator keep my records?",
    a: "No. Records belong to your records vendor and your counsel. We don't run your records, and this is not legal advice.",
  },
  {
    q: "What should I ask an FFL website vendor?",
    a: "Ask who owns the site if you leave, whether it runs on your domain, whether you have to change registers, how many distributor catalogs it carries, who fixes it when it breaks, and whether it is month to month.",
  },
  {
    q: "Can I sell products I don't stock?",
    a: "Yes. FFL Accelerator carries 21 distributor catalogs, with inventory updates every 20 minutes and automated dropshipping. Sell your own stock, the catalogs, or both.",
  },
];

export const FAQ_MIGRATION: FaqItem[] = [
  {
    q: "Will I lose my search rankings if I switch?",
    a: "We move the catalog you care about and redirect the pages that already rank. No one can promise rankings after a switch, and we don't.",
  },
  {
    q: "Can I keep my domain?",
    a: "Yes. Keep your domain. We build the new WooCommerce store on it before you give notice.",
  },
  {
    q: "Will my site go dark during the switch?",
    a: "No. We build WooCommerce on your domain first, move what ranks, test a live cart, then cut DNS. Do not give notice until the new store is ready.",
  },
  {
    q: "Do I have to change my register?",
    a: "No. Keep the register you already run. We connect it only if you want the counter and the site to share inventory. When it's connected, the register and the website sync both ways.",
  },
  {
    q: "How long does a switch take?",
    a: "From about a week to several weeks, depending on the features you need.",
  },
  {
    q: "What happens to my email when the site moves?",
    a: "Nothing. Moving the site has no impact on your shop's email.",
  },
  {
    q: "Can I redesign the site while I switch?",
    a: "Yes. Basic Setup is a Branded Online Storefront. Retail Setup is a Full Custom Website. We look at the store you have and pick the setup with you.",
  },
  {
    q: "Do I own the site if I leave later?",
    a: "Yes. It is WordPress. Cancel and the site goes with you.",
  },
];

export const FAQ_HOSTING: FaqItem[] = [
  {
    q: "What is managed FFL website hosting?",
    a: "We build, host, support, and promote your WooCommerce website on your domain, and a webmaster is included. You run the store. We keep the site running.",
  },
  {
    q: "What does the webmaster do?",
    a: "Your webmaster covers VIP support for WordPress, WooCommerce, your custom theme and all other plugins, with free email and chat support and concierge onboarding.",
  },
  {
    q: "Are updates and backups included?",
    a: "Yes. WordPress and plugin updates are included, and so are backups.",
  },
  {
    q: "What uptime is the site backed by?",
    a: "Hosting is backed by WP Engine's 99.95% uptime SLA.",
  },
  {
    q: "Is my site monitored?",
    a: "Yes. Uptime monitoring runs around the clock, with advanced site monitoring on top.",
  },
  {
    q: "Are there limits on traffic or products?",
    a: "No. Hosting, storage, bandwidth, products and orders are unlimited.",
  },
  {
    q: "Am I locked in?",
    a: "No. Month to month. MSA at signup. Cancel and the site goes with you.",
  },
  {
    q: "Will you run a site for an FFL store?",
    a: "Yes. We allow FFL stores.",
  },
];

export const FAQ_HOME_BASED: FaqItem[] = [
  {
    q: "What software does a home-based FFL need?",
    a: "Usually records software and a website. A register only matters if you also sell in person. FFL Accelerator is the website.",
  },
  {
    q: "Do I need a POS for a home-based FFL?",
    a: "No. Connect a register only if you want the counter and the site to share inventory. When it's connected, the register and the website sync both ways.",
  },
  {
    q: "Can I sell online without carrying stock?",
    a: "Yes. FFL Accelerator connects distributor catalogs with automated dropshipping. Sell your own stock, the catalogs, or both.",
  },
  {
    q: "Can I run it without a storefront?",
    a: "Yes. Dropshipping can run without a retail floor. You still need a valid FFL. Ask your attorney about the rules where you are. This is not legal advice.",
  },
  {
    q: "How does the FFL step work when I sell online?",
    a: "FFL Checkout handles the FFL step at checkout. Your records system stays your records system.",
  },
  {
    q: "How do I start?",
    a: "Use the form. We look at how you sell today and pick Basic Setup or Retail Setup with you. Then it's one monthly plan, month to month.",
  },
];
