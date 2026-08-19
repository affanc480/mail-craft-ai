"use client";

import Link from "next/link";
import AccountShell from "@/components/AccountShell";
import styles from "@/components/AccountPage.module.css";

const FAQS = [
  { q: "How do credits work?", a: "Every humanized email deducts one credit. Free plan accounts start with 5." },
  { q: "What happens when I run out of credits?", a: "The Humanize button is disabled until you upgrade or your credits renew." },
  { q: "Can I cancel anytime?", a: "Yes — manage or cancel your plan any time from the Billing page." },
];

export default function HelpPage() {
  return (
    <AccountShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Help & Support</h1>
            <p className={styles.subtitle}>Quick answers, or reach out if you're still stuck.</p>
          </div>
          <Link href="/contact" className={styles.primaryBtn}>
            Contact Support
          </Link>
        </header>

        <section className={styles.list}>
          {FAQS.map((f) => (
            <div key={f.q} className={styles.card}>
              <p className={styles.itemTitle}>{f.q}</p>
              <p className={styles.itemMeta} style={{ marginTop: "0.35rem" }}>{f.a}</p>
            </div>
          ))}
        </section>

        <section className={styles.card} style={{ marginTop: "1.5rem" }}>
          <h3 className={styles.cardTitle}>More resources</h3>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/faq" className={styles.outlineBtn}>Full FAQ</Link>
            <Link href="/contact" className={styles.outlineBtn}>Contact Us</Link>
            <Link href="/terms" className={styles.outlineBtn}>Terms</Link>
          </div>
        </section>
      </main>
    </AccountShell>
  );
}
