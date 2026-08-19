"use client";

import AccountShell from "@/components/AccountShell";
import styles from "@/components/AccountPage.module.css";

export default function UsagePage() {
  const creditsUsed = 340;
  const creditsTotal = 500;
  const pct = Math.round((creditsUsed / creditsTotal) * 100);

  return (
    <AccountShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Usage</h1>
            <p className={styles.subtitle}>Track how your credits and requests are being spent this month.</p>
          </div>
        </header>

        <section className={styles.grid}>
          <div className={styles.card}>
            <span className={styles.metricLabel}>Emails Humanized</span>
            <div className={styles.metricValue}>142</div>
            <span className={styles.metricTrend}>+12% from last month</span>
          </div>
          <div className={styles.card}>
            <span className={styles.metricLabel}>Total Requests</span>
            <div className={styles.metricValue}>168</div>
            <span className={styles.metricTrend}>26 rewrites, 142 humanizations</span>
          </div>
          <div className={styles.card}>
            <span className={styles.metricLabel}>Last Activity</span>
            <div className={styles.metricValue} style={{ fontSize: "1.2rem" }}>2 hours ago</div>
            <span className={styles.metricTrend}>SaaS Demo Request Follow-Up</span>
          </div>
        </section>

        <section className={styles.card}>
          <h3 className={styles.cardTitle}>Monthly Credits</h3>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", color: "#334155" }}>
            <span>Credits Remaining</span>
            <strong>{creditsTotal - creditsUsed} / {creditsTotal}</strong>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${pct}%` }} />
          </div>
        </section>
      </main>
    </AccountShell>
  );
}
