import EmailSubjectGeneratorClient from "./EmailSubjectGeneratorClient";

export const metadata = {
  title: "Email Subject Generator — Strong Subject Lines in Seconds",
  description:
    "Paste your email and MailCraft AI generates several strong subject line options to choose from.",
  alternates: {
    canonical: "/tools/email-subject-generator",
  },
  openGraph: {
    title: "Email Subject Generator | MailCraft AI",
    description: "Generates several strong subject line options from your email body.",
    url: "/tools/email-subject-generator",
    type: "website",
  },
};

export default function EmailSubjectGeneratorPage() {
  return <EmailSubjectGeneratorClient />;
}
