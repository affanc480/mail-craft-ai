import Link from "next/link";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "./analysis.module.css";

export const metadata = {
  title: "Analysis Results — See Your Vibe Score",
  description:
    "See how MailCraft AI scores a cold email draft: Vibe Score, tone, spam risk, readability, and the exact sentences flagged for sounding robotic.",
  alternates: {
    canonical: "/analysis",
  },
  openGraph: {
    title: "Analysis Results | MailCraft AI",
    description:
      "Vibe Score, tone, spam risk, and readability — see exactly how MailCraft AI scores a cold email draft.",
    url: "/analysis",
    type: "website",
  },
};

const VIBE_SCORE = 68;

const METRICS = [
  { label: "Tone", value: "Slightly Corporate", icon: "psychology", tone: "warn" },
  { label: "Spam Risk", value: "Low", icon: "track_changes", tone: "good" },
  { label: "Readability", value: "Grade 9", icon: "menu_book", tone: "good" },
  { label: "Length", value: "142 words", icon: "notes", tone: "neutral" },
];

const FLAGGED_SENTENCES = [
  {
    id: 1,
    severity: "high",
    tag: "Pushy CTA",
    sentence: "I need you to hop on a call with me this week to discuss this further.",
    reason: "Commands the reader instead of inviting them — reads as demanding rather than collaborative.",
  },
  {
    id: 2,
    severity: "medium",
    tag: "Corporate Jargon",
    sentence: "We leverage best-in-class synergies to drive value for our stakeholders.",
    reason: "Buzzword-heavy phrasing that sounds AI-generated and lacks a concrete, human message.",
  },
  {
    id: 3,
    severity: "high",
    tag: "Spam Trigger",
    sentence: "Act now — this exclusive offer won't last, so don't miss out!",
    reason: "\u201cAct now\u201d and \u201cdon't miss out\u201d are common phrases flagged by Gmail and Outlook spam filters.",
  },
  {
    id: 4,
    severity: "low",
    tag: "Generic Opener",
    sentence: "I hope this email finds you well.",
    reason: "Overused template opener — personalizing the first line boosts reply rates.",
  },
];

const severityLabel = {
  high: "High Impact",
  medium: "Medium Impact",
  low: "Low Impact",
};

export default function AnalysisPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header} as="div">
          <h1 className={styles.title}>Analysis Results</h1>
          <p className={styles.subtitle}>
            Here&rsquo;s how your draft scored and the sentences worth rewriting before you send it.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.scoreCard}>
          <div className={styles.scoreRing} style={{ "--score": VIBE_SCORE }}>
            <span className={styles.scoreNumber}>{VIBE_SCORE}</span>
            <span className={styles.scoreOutOf}>/ 100</span>
          </div>
          <div className={styles.scoreDetails}>
            <span className={styles.scoreBadge}>Vibe Score</span>
            <h2 className={styles.scoreHeadline}>Slightly Robotic</h2>
            <p className={styles.scoreText}>
              Your draft leans formal and template-like. Softening the CTA and cutting the
              spam-trigger phrasing should move you into the &ldquo;Human&rdquo; range.
            </p>
          </div>
        </AnimateIn>

        <div className={styles.metrics}>
          {METRICS.map((metric, index) => (
            <AnimateIn key={metric.label} direction="up" delay={180 + index * 80} className={styles.metricCard}>
              <span
                className={`material-symbols-outlined ${styles.metricIcon} ${styles[metric.tone]}`}
                aria-hidden="true"
              >
                {metric.icon}
              </span>
              <div>
                <p className={styles.metricLabel}>{metric.label}</p>
                <p className={styles.metricValue}>{metric.value}</p>
              </div>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn direction="up" className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Flagged Sentences</h2>
          <span className={styles.sectionCount}>{FLAGGED_SENTENCES.length} found</span>
        </AnimateIn>

        <div className={styles.flaggedList}>
          {FLAGGED_SENTENCES.map((item, index) => (
            <AnimateIn
              key={item.id}
              direction="up"
              delay={index * 90}
              className={styles.flaggedCard}
            >
              <div className={styles.flaggedHead}>
                <span className={`${styles.severityDot} ${styles[item.severity]}`} aria-hidden="true" />
                <span className={styles.flaggedTag}>{item.tag}</span>
                <span className={styles.severityLabel}>{severityLabel[item.severity]}</span>
              </div>
              <p className={styles.flaggedSentence}>&ldquo;{item.sentence}&rdquo;</p>
              <p className={styles.flaggedReason}>{item.reason}</p>
            </AnimateIn>
          ))}
        </div>

        <AnimateIn direction="up" className={styles.actions}>
          <Button href="/suggestions" variant="primary" icon="auto_awesome">
            View Rewrites &amp; Subject Lines
          </Button>
          <Button href="/compare" variant="secondary" icon="compare_arrows">
            See Before vs. After
          </Button>
        </AnimateIn>

        <Link href="/" className={styles.backLink}>
          &larr; Back to Draft Input
        </Link>
      </div>
    </div>
  );
}
