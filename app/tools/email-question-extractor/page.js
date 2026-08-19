import QuestionExtractorClient from "./QuestionExtractorClient";

export const metadata = {
  title: "Email Question Extractor — Never Miss a Question Again",
  description:
    "Paste an email and MailCraft AI pulls out every question you need to answer, so nothing slips through in your reply.",
  alternates: {
    canonical: "/tools/email-question-extractor",
  },
  openGraph: {
    title: "Email Question Extractor | MailCraft AI",
    description: "Pulls out every question you need to answer from an incoming email.",
    url: "/tools/email-question-extractor",
    type: "website",
  },
};

export default function QuestionExtractorPage() {
  return <QuestionExtractorClient />;
}
