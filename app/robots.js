import { SITE_URL } from "@/lib/seo-config";

// Next.js App Router metadata route — generates /robots.txt at build/request
// time from a single config object instead of a hand-maintained static file.
export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          // Authenticated / account-only screens: no unique public value,
          // and content is per-user, so they shouldn't be crawled or indexed.
          "/dashboard",
          "/history",
          "/saved-drafts",
          "/usage",
          "/billing",
          "/notifications",
          "/profile",
          "/help",
          "/settings",
          // Transactional auth flows: nothing to rank for, and indexing
          // them can leak account-flow UI into search results.
          "/forgot-password",
          "/reset-password",
          "/verify-otp",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
