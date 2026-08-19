// ---------------------------------------------------------------------------
// Central SEO / site configuration.
//
// One source of truth for the production URL, brand name, default social
// copy, and keyword list so metadata stays consistent across layout.js,
// sitemap.js, robots.js, and any page-level JSON-LD — instead of the same
// strings being duplicated (and drifting) across every route.
//
// NOTE: SITE_URL is a placeholder based on the domain used in the contact
// page (support@mailcraftai.app). Update it to the real production domain
// before deploying — every canonical URL, the sitemap, robots.txt, and the
// Open Graph/Twitter metadata all derive from this one value.
// ---------------------------------------------------------------------------

export const SITE_URL = "https://mailcraftai.app";

export const SITE_NAME = "MailCraft AI";

export const SITE_TITLE = "MailCraft AI — Tone Checker & Rewriting Assistant";

export const SITE_DESCRIPTION =
  "MailCraft AI checks the tone of your cold outreach email before you send it. Get an instant Vibe Score, flagged sentences, subject line suggestions, and AI rewrites that sound human — not robotic.";

export const TWITTER_HANDLE = "@mailcraftai";

export const DEFAULT_KEYWORDS = [
  "MailCraft AI",
  "AI email writer",
  "AI email generator",
  "AI email assistant",
  "AI email humanizer",
  "professional email writer",
  "rewrite AI emails",
  "humanize AI emails",
  "business email generator",
  "professional email assistant",
  "AI email drafting",
  "email writing tool",
  "AI productivity software",
  "AI communication tool",
  "cold email tone checker",
];

/**
 * Build a full absolute URL for a given site-relative path.
 * @param {string} path - e.g. "/about"
 */
export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString();
}
