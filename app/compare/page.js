import Link from "next/link";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "./compare.module.css";

export const metadata = {
  title: "Before vs. After — See an AI Email Rewrite",
  description:
    "See a real example of MailCraft AI in action: a stiff, corporate cold email rewritten into a natural, human-sounding message, side by side with the Vibe Score for each.",
  alternates: {
    canonical: "/compare",
  },
  openGraph: {
    title: "Before vs. After | MailCraft AI",
    description:
      "A stiff cold email, rewritten into a natural, human-sounding message — side by side with the Vibe Score for each.",
    url: "/compare",
    type: "website",
  },
};

const ORIGINAL = `Hi there,

I hope this email finds you well. I need you to hop on a call with me this week to discuss this further. We leverage best-in-class synergies to drive value for our stakeholders, and I believe our platform would be a great fit for your team.

Act now — this exclusive offer won't last, so don't miss out!

Best regards,
Sales Team`;

const REWRITTEN = `Hi Priya,

Congrats on the recent Series B — exciting stuff. Would you have 15 minutes this week to chat? Happy to work around your schedule.

We help teams like yours ship faster without adding headcount, and a couple of your competitors have seen solid results in their first month.

If it's useful, I'd love to set up a short walkthrough — no pressure either way.

Best,
Alex`;

export default function ComparePage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Before vs. After</h1>
          <p className={styles.subtitle}>
            Your original draft, side by side with the humanized rewrite.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.scoreStrip}>
          <div className={styles.scoreItem}>
            <span className={styles.scoreItemLabel}>Original Vibe Score</span>
            <span className={`${styles.scoreItemValue} ${styles.low}`}>68</span>
          </div>
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
          <div className={styles.scoreItem}>
            <span className={styles.scoreItemLabel}>Rewritten Vibe Score</span>
            <span className={`${styles.scoreItemValue} ${styles.high}`}>93</span>
          </div>
        </AnimateIn>

        <div className={styles.grid}>
          <AnimateIn direction="left" delay={150} className={styles.column}>
            <div className={styles.columnHeader}>
              <span className="material-symbols-outlined" aria-hidden="true">
                description
              </span>
              <h2>Original Draft</h2>
            </div>
            <pre className={styles.textBlock}>{ORIGINAL}</pre>
          </AnimateIn>

          <AnimateIn direction="right" delay={150} className={`${styles.column} ${styles.highlighted}`}>
            <div className={styles.columnHeader}>
              <span className="material-symbols-outlined" aria-hidden="true">
                auto_awesome
              </span>
              <h2>Humanized Rewrite</h2>
            </div>
            <pre className={styles.textBlock}>{REWRITTEN}</pre>
          </AnimateIn>
        </div>

        <AnimateIn direction="up" className={styles.actions}>
          <Button href="/" variant="primary" icon="refresh">
            Analyze Another Draft
          </Button>
          <Link href="/history" className={styles.backLink}>
            View past analyses &rarr;
          </Link>
        </AnimateIn>
      </div>
    </div>
  );
}
