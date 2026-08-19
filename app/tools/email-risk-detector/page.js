import EmailRiskDetectorClient from "./EmailRiskDetectorClient";

export const metadata = {
  title: "Email Risk Detector — Catch Risky Commitments",
  description:
    "Paste your email and MailCraft AI flags risky commitments, guarantees, and phrasing before you hit send, with a safer suggested rewrite.",
  alternates: {
    canonical: "/tools/email-risk-detector",
  },
  openGraph: {
    title: "Email Risk Detector | MailCraft AI",
    description: "Flags risky commitments, promises, and phrasing before you hit send.",
    url: "/tools/email-risk-detector",
    type: "website",
  },
};

export default function EmailRiskDetectorPage() {
  return <EmailRiskDetectorClient />;
}
