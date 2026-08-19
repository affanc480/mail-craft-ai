"use client";

import styles from "./analysis.module.css";
import AccountShell from "@/components/AccountShell";

const PLANS = [
  {
    name: "Free",
    price: "$0",
    period: "/ forever",
    features: [
      "5 email humanizations",
      "Basic AI Humanizer",
      "Community support",
    ],
    current: true,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/ month",
    features: [
      "Unlimited humanizations",
      "Faster AI processing",
      "Premium models",
      "Full email history",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Business",
    price: "$49",
    period: "/ month",
    features: [
      "Everything in Pro",
      "Team accounts",
      "API access",
      "Usage analytics",
      "Dedicated support",
    ],
  },
];

export default function BillingPage() {
  // Placeholder usage numbers for the current (Free) plan — there's no
  // backend/database yet, so this isn't wired to real credit tracking.
  const creditsUsed = 2;
  const creditsTotal = 5;
  const pct = Math.round((creditsUsed / creditsTotal) * 100);

  return (
    <AccountShell>
    <main className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Subscription & Billing</h1>
        <p className={styles.subtitle}>Manage your current plan, usage limits, and invoices.</p>
      </header>

      {/* Current Plan Summary */}
      <section className={styles.planCard}>
        <div className={styles.planHeader}>
          <div>
            <span className={styles.planBadge}>Active Plan</span>
            <h2 className={styles.planTitle}>Free Plan</h2>
            <p className={styles.planPrice}>$0 <span>/ forever</span></p>
          </div>
          <button className={styles.outlineBtn}>Upgrade Plan</button>
        </div>

        <div className={styles.usageSection}>
          <div className={styles.usageHeader}>
            <span>Credits Remaining</span>
            <strong className={styles.creditsRemaining}>
              {creditsTotal - creditsUsed} / {creditsTotal}
            </strong>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${pct}%` }}></div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section style={{ marginTop: "2rem" }}>
        <h3 className={styles.cardTitle} style={{ marginBottom: "1rem" }}>Plans</h3>
        <div className={styles.pricingGrid}>
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`${styles.pricingCard} ${plan.current ? styles.pricingCardActive : ""} ${
                plan.featured ? styles.pricingCardFeatured : ""
              }`}
            >
              {plan.featured && <span className={styles.pricingBadge}>Most Popular</span>}
              <h4 className={styles.pricingName}>{plan.name}</h4>
              <div className={styles.pricingPrice}>
                {plan.price} <span>{plan.period}</span>
              </div>
              <ul className={styles.pricingFeatures}>
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <button
                className={`${styles.pricingBtn} ${
                  plan.current ? styles.pricingBtnCurrent : styles.pricingBtnPrimary
                }`}
                disabled={plan.current}
              >
                {plan.current ? "Current Plan" : "Upgrade"}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Payment History */}
      <section className={styles.historyCard} style={{ marginTop: "2rem" }}>
        <h3 className={styles.cardTitle}>Recent Invoices</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Invoice</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td colSpan={4} style={{ textAlign: "center", color: "#64748b", padding: "1.5rem 0" }}>
                No invoices yet — you're on the Free plan.
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
    </AccountShell>
  );
}
