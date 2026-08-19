import EmailSummarizerClient from "./EmailSummarizerClient";

export const metadata = {
  title: "Email Summarizer — Condense Long Emails Instantly",
  description:
    "Paste a long email or thread and MailCraft AI gives you a short 2-5 line summary with the main points and important information.",
  alternates: {
    canonical: "/tools/email-summarizer",
  },
  openGraph: {
    title: "Email Summarizer | MailCraft AI",
    description:
      "Condenses long emails or threads into a short summary with the key points.",
    url: "/tools/email-summarizer",
    type: "website",
  },
};

export default function EmailSummarizerPage() {
  return <EmailSummarizerClient />;
}
