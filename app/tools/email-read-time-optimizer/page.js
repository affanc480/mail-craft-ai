import ReadTimeOptimizerClient from "./ReadTimeOptimizerClient";

export const metadata = {
  title: "Read-Time Optimizer — Trim Emails Without Losing Meaning",
  description:
    "Paste your email and MailCraft AI estimates the reading time, then shows how much you can trim it by without losing important information.",
  alternates: {
    canonical: "/tools/email-read-time-optimizer",
  },
  openGraph: {
    title: "Read-Time Optimizer | MailCraft AI",
    description:
      "Estimates reading time and shows how much you can trim without losing meaning.",
    url: "/tools/email-read-time-optimizer",
    type: "website",
  },
};

export default function ReadTimeOptimizerPage() {
  return <ReadTimeOptimizerClient />;
}
