import EmailIntentDetectorClient from "./EmailIntentDetectorClient";

export const metadata = {
  title: "Email Intent Detector — Understand What's Really Being Asked",
  description:
    "Paste an email and MailCraft AI identifies the primary intent, secondary intent, urgency, expected action, and deadline.",
  alternates: {
    canonical: "/tools/email-intent-detector",
  },
  openGraph: {
    title: "Email Intent Detector | MailCraft AI",
    description:
      "Identifies the primary intent, urgency, and expected action behind an email.",
    url: "/tools/email-intent-detector",
    type: "website",
  },
};

export default function EmailIntentDetectorPage() {
  return <EmailIntentDetectorClient />;
}
