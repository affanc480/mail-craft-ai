import Link from "next/link";
import AnimateIn from "@/components/AnimateIn";
import styles from "./history.module.css";
import AccountShell from "@/components/AccountShell";

export const metadata = {
  title: "History",
  robots: {
    index: false,
    follow: false,
  },
};

const HISTORY = [
  {
    id: 1,
    title: "Follow-up to product demo",
    date: "Jul 19, 2026",
    score: 93,
    status: "Human",
    snippet: "Congrats on the recent Series B — exciting stuff. Would you have 15 minutes...",
  },
  {
    id: 2,
    title: "Cold outreach — SaaS founders list",
    date: "Jul 17, 2026",
    score: 68,
    status: "Slightly Robotic",
    snippet: "I hope this email finds you well. I need you to hop on a call with me...",
  },
  {
    id: 3,
    title: "Partnership pitch — Nova Retail",
    date: "Jul 14, 2026",
    score: 81,
    status: "Human",
    snippet: "Loved what your team shipped last quarter. Quick idea for cutting...",
  },
  {
    id: 4,
    title: "Re-engagement — dormant leads",
    date: "Jul 10, 2026",
    score: 41,
    status: "Robotic",
    snippet: "We leverage best-in-class synergies to drive value for our stakeholders...",
  },
  {
    id: 5,
    title: "Investor intro request",
    date: "Jul 6, 2026",
    score: 88,
    status: "Human",
    snippet: "Saw your post on scaling support teams and thought of you immediately...",
  },
];

function scoreTone(score) {
  if (score >= 80) return styles.good;
  if (score >= 60) return styles.warn;
  return styles.bad;
}

export default function HistoryPage() {
  return (
    <AccountShell>
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <div>
            <h1 className={styles.title}>History</h1>
            <p className={styles.subtitle}>Every draft you&rsquo;ve analyzed, with its Vibe Score.</p>
          </div>
          <Link href="/" className={styles.newButton}>
            <span className="material-symbols-outlined" aria-hidden="true">
              add
            </span>
            New Analysis
          </Link>
        </AnimateIn>

        <div className={styles.list}>
          {HISTORY.map((item, index) => (
            <AnimateIn key={item.id} direction="up" delay={index * 80} className={styles.rowWrap}>
              <Link href="/analysis" className={styles.row}>
                <div className={`${styles.scoreChip} ${scoreTone(item.score)}`}>{item.score}</div>
                <div className={styles.rowBody}>
                  <div className={styles.rowTop}>
                    <h2 className={styles.rowTitle}>{item.title}</h2>
                    <span className={styles.rowDate}>{item.date}</span>
                  </div>
                  <p className={styles.rowSnippet}>{item.snippet}</p>
                  <span className={`${styles.statusTag} ${scoreTone(item.score)}`}>{item.status}</span>
                </div>
                <span className={`material-symbols-outlined ${styles.chevron}`} aria-hidden="true">
                  chevron_right
                </span>
              </Link>
            </AnimateIn>
          ))}
        </div>
      </div>
    </div>
    </AccountShell>
  );
}