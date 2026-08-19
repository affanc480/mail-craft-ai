import EmailInsightsClient from "./EmailInsightsClient";

export const metadata = {
  title: "Email Insights — Extract Tasks, Dates & Requests",
  description:
    "Paste in a long email and MailCraft AI pulls out the key points, action items, dates, and requests so you don't have to re-read the whole thread.",
  alternates: {
    canonical: "/tools/email-insights",
  },
  openGraph: {
    title: "Email Insights | MailCraft AI",
    description:
      "Extracts important points, tasks, dates, requests, and more from an email.",
    url: "/tools/email-insights",
    type: "website",
  },
};

export default function EmailInsightsPage() {
  return <EmailInsightsClient />;
}
