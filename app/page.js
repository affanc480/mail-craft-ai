import HomeClient from "./HomeClient";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "@/lib/seo-config";

// Metadata can only be exported from a Server Component, so the page shell
// stays server-rendered and delegates all interactive logic (state, the
// editor, routing) to HomeClient — output and behavior are unchanged, this
// only splits where the code lives.
export const metadata = {
  title: "AI Cold Email Tone Checker & Rewriter",
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function Page() {
  return <HomeClient />;
}
