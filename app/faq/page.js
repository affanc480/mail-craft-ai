import styles from "./analysis.module.css";
import FaqAccordion from "./FaqAccordion";

export const metadata = {
  title: "FAQ — Common Questions About MailCraft AI",
  description:
    "Answers to common questions about MailCraft AI: how the Vibe Score works, how the Spam-Free check protects deliverability, and how your draft data is handled.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions | MailCraft AI",
    description:
      "Answers to common questions about the Vibe Score, the Spam-Free check, and how MailCraft AI handles your draft data.",
    url: "/faq",
    type: "website",
  },
};

const FAQS = [
  {
    category: "General",
    q: "What is MailCraft AI and how does it work?",
    a: "MailCraft AI analyzes cold emails using specialized linguistic models. It identifies overly formal corporate jargon, transactional phrasing, and spam triggers—then offers rewritten alternatives that sound natural and conversational.",
  },
  {
    category: "General",
    q: "How is this different from generic tools like ChatGPT?",
    a: "Generic AI often produces recognizable patterns like 'I hope this email finds you well' or overly enthusiastic fluff. MailCraft AI is tuned specifically for inbox deliverability, brevity, and human rapport.",
  },
  {
    category: "Scoring",
    q: "How does the 'Vibe Score' calculated?",
    a: "The Vibe Score measures draft authenticity, conciseness, readability grade, and tone. A score above 85 indicates a high probability of feeling like a 1-to-1 human email.",
  },
  {
    category: "Deliverability",
    q: "How does the Spam-Free check work?",
    a: "We scan your email content against an updated database of spam filter flags (like 'free trial', 'guaranteed ROI', or ALL CAPS formatting) to protect your domain reputation.",
  },
  {
    category: "Privacy",
    q: "Is my email draft data private and secure?",
    a: "Yes! Your drafts are processed temporarily for analysis and are never sold or used to train public language models.",
  },
];

// FAQPage structured data makes these Q&A pairs eligible for rich results
// (expandable FAQ snippets) directly in Google Search.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

export default function FAQPage() {
  return (
    <main className={styles.container}>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <header className={styles.header}>
        <h1 className={styles.title}>Frequently Asked Questions</h1>
        <p className={styles.subtitle}>Everything you need to know about optimizing your outreach.</p>
      </header>

      <FaqAccordion faqs={FAQS} />
    </main>
  );
}
