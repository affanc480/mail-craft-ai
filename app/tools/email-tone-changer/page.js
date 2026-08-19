import EmailToneChangerClient from "./EmailToneChangerClient";

export const metadata = {
  title: "Email Tone Changer — Rewrite in Any Tone",
  description:
    "Paste your email and choose a tone — professional, friendly, formal, casual, polite, confident, assertive, or apologetic — and MailCraft AI rewrites it instantly.",
  alternates: {
    canonical: "/tools/email-tone-changer",
  },
  openGraph: {
    title: "Email Tone Changer | MailCraft AI",
    description:
      "Rewrites your email in a different tone — professional, friendly, formal, and more.",
    url: "/tools/email-tone-changer",
    type: "website",
  },
};

export default function EmailToneChangerPage() {
  return <EmailToneChangerClient />;
}
