import Link from "next/link";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "./suggestions.module.css";

export const metadata = {
  title: "AI Rewrite Suggestions & Subject Lines",
  description:
    "Browse example AI-generated subject line ideas and sentence rewrites from MailCraft AI, each with a confidence score for how natural it sounds.",
  alternates: {
    canonical: "/suggestions",
  },
  openGraph: {
    title: "Rewrite Suggestions | MailCraft AI",
    description:
      "AI-generated subject line ideas and sentence rewrites, each scored for how natural it sounds.",
    url: "/suggestions",
    type: "website",
  },
};

const SUBJECT_LINES = [
  { text: "Quick question about {{company}}'s Q3 roadmap", confidence: 92 },
  { text: "Idea for cutting {{company}}'s onboarding time in half", confidence: 87 },
  { text: "Saw your post on scaling support — thought of this", confidence: 81 },
];

const REWRITES = [
  {
    id: 1,
    original: "I need you to hop on a call with me this week to discuss this further.",
    rewrite: "Would you have 15 minutes this week to chat? Happy to work around your schedule.",
    confidence: 94,
  },
  {
    id: 2,
    original: "We leverage best-in-class synergies to drive value for our stakeholders.",
    rewrite: "We help teams like yours ship faster without adding headcount.",
    confidence: 89,
  },
  {
    id: 3,
    original: "Act now — this exclusive offer won't last, so don't miss out!",
    rewrite: "If it's useful, I'd love to set up a short walkthrough — no pressure either way.",
    confidence: 96,
  },
  {
    id: 4,
    original: "I hope this email finds you well.",
    rewrite: "Congrats on the recent Series B \u2014 exciting stuff.",
    confidence: 78,
  },
];

export default function SuggestionsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Subject Lines &amp; Rewrites</h1>
          <p className={styles.subtitle}>
            Pick a subject line and swap in the rewritten sentences below to make your draft sound
            like it came from a person, not a template.
          </p>
        </AnimateIn>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className="material-symbols-outlined" aria-hidden="true">
              subject
            </span>
            Suggested Subject Lines
          </h2>
          <div className={styles.subjectList}>
            {SUBJECT_LINES.map((subject, index) => (
              <AnimateIn key={subject.text} direction="up" delay={index * 100} className={styles.subjectCard}>
                <p className={styles.subjectText}>{subject.text}</p>
                <div className={styles.subjectMeta}>
                  <span className={styles.confidence}>{subject.confidence}% match</span>
                  <button type="button" className={styles.copyButton}>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      content_copy
                    </span>
                    Copy
                  </button>
                </div>
              </AnimateIn>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className="material-symbols-outlined" aria-hidden="true">
              auto_fix_high
            </span>
            Sentence Rewrites
          </h2>
          <div className={styles.rewriteList}>
            {REWRITES.map((item, index) => (
              <AnimateIn key={item.id} direction="up" delay={index * 100} className={styles.rewriteCard}>
                <div className={styles.rewriteRow}>
                  <span className={styles.rewriteLabel}>Original</span>
                  <p className={styles.originalText}>&ldquo;{item.original}&rdquo;</p>
                </div>
                <div className={styles.rewriteRow}>
                  <span className={styles.rewriteLabel}>Rewrite</span>
                  <p className={styles.rewriteText}>&ldquo;{item.rewrite}&rdquo;</p>
                </div>
                <div className={styles.rewriteFooter}>
                  <span className={styles.confidence}>{item.confidence}% confidence</span>
                  <button type="button" className={styles.copyButton}>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      content_copy
                    </span>
                    Copy rewrite
                  </button>
                </div>
              </AnimateIn>
            ))}
          </div>
        </section>

        <AnimateIn direction="up" className={styles.actions}>
          <Button href="/compare" variant="primary" icon="compare_arrows">
            See Full Before &amp; After
          </Button>
          <Link href="/" className={styles.backLink}>
            &larr; Back to Draft Input
          </Link>
        </AnimateIn>
      </div>
    </div>
  );
}
