import EmailGenerationClient from "./EmailGenerationClient";

export const metadata = {
  title: "Email Generation — Write an Email from a Prompt",
  description:
    "Describe who you're writing to and what you need to say — MailCraft AI generates a ready-to-send email from a prompt or a few details.",
  alternates: {
    canonical: "/tools/email-generation",
  },
  openGraph: {
    title: "Email Generation | MailCraft AI",
    description: "Generates an email from a prompt/details.",
    url: "/tools/email-generation",
    type: "website",
  },
};

export default function EmailGenerationPage() {
  return <EmailGenerationClient />;
}
