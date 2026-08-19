import EmailReplyClient from "./EmailReplyClient";

export const metadata = {
  title: "Email Reply Assistant — Generate Replies in Seconds",
  description:
    "Paste an incoming email and MailCraft AI drafts a clear, professional reply in seconds — pick a tone and add the points you want to make.",
  alternates: {
    canonical: "/tools/email-reply-assistant",
  },
  openGraph: {
    title: "Email Reply Assistant | MailCraft AI",
    description:
      "Generate clear, professional replies to incoming emails in seconds.",
    url: "/tools/email-reply-assistant",
    type: "website",
  },
};

export default function EmailReplyAssistantPage() {
  return <EmailReplyClient />;
}
