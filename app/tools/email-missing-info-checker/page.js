import MissingInfoCheckerClient from "./MissingInfoCheckerClient";

export const metadata = {
  title: "Missing Information Checker — Catch Unclear Emails Before You Send",
  description:
    "Paste your draft and MailCraft AI flags missing details — like which project, what timeframe, or what you actually need — and rewrites it to be clear.",
  alternates: {
    canonical: "/tools/email-missing-info-checker",
  },
  openGraph: {
    title: "Missing Information Checker | MailCraft AI",
    description:
      "Checks your draft for missing details before you send it, and suggests a fix.",
    url: "/tools/email-missing-info-checker",
    type: "website",
  },
};

export default function MissingInfoCheckerPage() {
  return <MissingInfoCheckerClient />;
}
