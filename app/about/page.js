import Link from "next/link";
import styles from "./analysis.module.css";

export const metadata = {
  title: "About Us — Our Mission",
  description:
    "MailCraft AI was built to end robotic outreach. Learn how our AI email assistant analyzes tone, removes corporate jargon, and rewrites cold emails so they sound human.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About MailCraft AI — Our Mission",
    description:
      "MailCraft AI was built to end robotic outreach: tone analysis, jargon removal, and human-sounding rewrites for cold email.",
    url: "/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <main className={styles.container}>
      {/* Hero Section */}
      <section className={styles.heroSection}>
        <span className={styles.badge}>Our Mission</span>
        <h1 className={styles.title}>
          Bringing <span className={styles.highlight}>Human Warmth</span> Back to Cold Email
        </h1>
        <p className={styles.subtitle}>
          MailCraft AI was built to end robotic outreach. We analyze tone, remove corporate jargon, and rewrite drafts so every recipient feels like they’re hearing from an authentic, thoughtful peer.
        </p>
        <Link href="/" className={styles.ctaButton}>
          Start Analyzing Drafts
        </Link>
      </section>

      {/* Feature Cards Grid */}
      <section className={styles.gridSection}>
        <div className={styles.card}>
          <span className={`material-symbols-outlined ${styles.cardIcon}`}>
            sentiment_satisfied
          </span>
          <h2 className={styles.cardTitle}>Tone Intelligence</h2>
          <p className={styles.cardText}>
            We identify stiff jargon, transactional phrasing, and passive voice before your prospects lose interest.
          </p>
        </div>

        <div className={styles.card}>
          <span className={`material-symbols-outlined ${styles.cardIcon}`}>
            auto_fix_high
          </span>
          <h2 className={styles.cardTitle}>Smart Rewriting</h2>
          <p className={styles.cardText}>
            Get clear, multi-option rewrites tailored specifically for executives, recruiters, founders, or potential clients.
          </p>
        </div>

        <div className={styles.card}>
          <span className={`material-symbols-outlined ${styles.cardIcon}`}>
            shield
          </span>
          <h2 className={styles.cardTitle}>Spam-Free Scoring</h2>
          <p className={styles.cardText}>
            Avoid "trigger" words that send your messages straight to the Gmail or Outlook spam folder.
          </p>
        </div>
      </section>

      {/* Extended Section: How It Works */}
      <section className={styles.storySection}>
        <h2 className={styles.storyTitle}>Why We Built MailCraft AI</h2>
        <div className={styles.storyGrid}>
          <div className={styles.storyBlock}>
            <h3>1. The Spam Problem</h3>
            <p>
              AI writing tools made sending 10,000 emails easy, but they ruined inbox trust. People instantly recognize templates and delete them.
            </p>
          </div>
          <div className={styles.storyBlock}>
            <h3>2. The Human Solution</h3>
            <p>
              We don't automate mass blast emails—we help you fine-tune key communications to make them sound genuinely personal and respectful of time.
            </p>
          </div>
          <div className={styles.storyBlock}>
            <h3>3. Higher Reply Rates</h3>
            <p>
              When your emails read like genuine peer-to-peer messages, open-to-reply rates double.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}