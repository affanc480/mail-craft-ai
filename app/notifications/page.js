"use client";

import { useState } from "react";
import AccountShell from "@/components/AccountShell";
import styles from "@/components/AccountPage.module.css";

const NOTIFS = [
  { id: 1, title: "Welcome to MailCraft AI!", meta: "Jul 10, 2026", type: "info" },
  { id: 2, title: "Your OTP code was sent", meta: "Jul 14, 2026", type: "info" },
  { id: 3, title: "Password changed successfully", meta: "Jul 14, 2026", type: "success" },
  { id: 4, title: "3 credits remaining this month", meta: "Jul 20, 2026", type: "warning" },
  { id: 5, title: "Credits exhausted — upgrade to keep going", meta: "Jul 21, 2026", type: "warning" },
];

const TOGGLES = [
  { key: "product", label: "Product updates", desc: "New features and improvements." },
  { key: "usage", label: "Usage alerts", desc: "Low-credit and plan-limit warnings." },
  { key: "billing", label: "Billing emails", desc: "Receipts and payment reminders." },
];

export default function NotificationsPage() {
  const [prefs, setPrefs] = useState({ product: true, usage: true, billing: true });

  return (
    <AccountShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Notifications</h1>
            <p className={styles.subtitle}>Recent alerts and what you get notified about.</p>
          </div>
        </header>

        <section className={styles.card} style={{ marginBottom: "1.5rem" }}>
          <h3 className={styles.cardTitle}>Preferences</h3>
          {TOGGLES.map((t) => (
            <div key={t.key} className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>{t.label}</p>
                <p className={styles.toggleDesc}>{t.desc}</p>
              </div>
              <label className={styles.switch}>
                <input
                  type="checkbox"
                  checked={prefs[t.key]}
                  onChange={() => setPrefs((p) => ({ ...p, [t.key]: !p[t.key] }))}
                />
                <span className={styles.slider} />
              </label>
            </div>
          ))}
        </section>

        <div className={styles.list}>
          {NOTIFS.map((n) => (
            <div key={n.id} className={styles.listItem}>
              <div>
                <p className={styles.itemTitle}>{n.title}</p>
                <p className={styles.itemMeta}>{n.meta}</p>
              </div>
              <span
                className={`${styles.badge} ${
                  n.type === "success" ? styles.badgeSuccess : n.type === "warning" ? styles.badgeWarning : ""
                }`}
              >
                {n.type}
              </span>
            </div>
          ))}
        </div>
      </main>
    </AccountShell>
  );
}
