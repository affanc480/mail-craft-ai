import HomeClient from "@/app/HomeClient";

export const metadata = {
  title: "Email Humanization — Make AI Emails Sound Human",
  description:
    "Paste an AI-generated email and MailCraft AI will check the tone, flag robotic phrasing, and rewrite it so it sounds like it came from a person.",
  alternates: {
    canonical: "/tools/email-humanization",
  },
  openGraph: {
    title: "Email Humanization | MailCraft AI",
    description:
      "Makes AI generated emails sound natural and human — instant tone check, flagged sentences, and human-sounding rewrites.",
    url: "/tools/email-humanization",
    type: "website",
  },
};

// Email Humanization is the site's flagship flow: paste a draft, get a
// Vibe Score + flagged sentences (/analysis), then human-sounding
// rewrites (/suggestions). That flow already lives in HomeClient, so the
// "Tools" entry point reuses it directly instead of duplicating it.
export default function EmailHumanizationPage() {
  return <HomeClient />;
}
