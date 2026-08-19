import { SITE_URL } from "@/lib/seo-config";

// Next.js App Router metadata route — generates /sitemap.xml.
// Only includes publicly indexable, crawlable pages (see robots.js for the
// account/auth routes that are intentionally excluded).
export default function sitemap() {
  const now = new Date();

  const routes = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/compare", changeFrequency: "monthly", priority: 0.8 },
    { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
    { path: "/analysis", changeFrequency: "monthly", priority: 0.6 },
    { path: "/suggestions", changeFrequency: "monthly", priority: 0.6 },
    { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
    { path: "/login", changeFrequency: "yearly", priority: 0.3 },
    { path: "/signup", changeFrequency: "yearly", priority: 0.5 },
    { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
