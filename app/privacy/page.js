import AnimateIn from "@/components/AnimateIn";
import styles from "../legal.module.css";

export const metadata = {
  title: "Privacy Policy",
  description:
    "Read the MailCraft AI privacy policy: what account and draft data we collect, how it's used, how long it's retained, and the choices you have.",
  alternates: {
    canonical: "/privacy",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Privacy Policy | MailCraft AI",
    description:
      "What account and draft data MailCraft AI collects, how it's used, and the choices you have.",
    url: "/privacy",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <span className={`material-symbols-outlined ${styles.headerIcon}`} aria-hidden="true">
            privacy_tip
          </span>
          <h1 className={styles.title}>Privacy Policy</h1>
          <p className={styles.updated}>Last updated: July 1, 2026</p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.body}>
          <section className={styles.section}>
            <h2>1. Overview</h2>
            <p>
              MailCraft AI (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) provides a tone-checking and
              rewriting tool for outbound email drafts. This policy explains what information we collect when you
              use the product, how we use it, and the choices you have.
            </p>
          </section>

          <section className={styles.section}>
            <h2>2. Information We Collect</h2>
            <ul>
              <li>
                <strong>Account information</strong> — name, email address, and company, provided when you sign up.
              </li>
              <li>
                <strong>Draft content</strong> — the email text you submit for analysis, along with the resulting
                Vibe Score, flagged sentences, and suggested rewrites.
              </li>
              <li>
                <strong>Usage data</strong> — pages visited, features used, and general device/browser information,
                collected to improve the product.
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>3. How We Use Your Information</h2>
            <p>We use the information above to:</p>
            <ul>
              <li>Run the tone analysis and generate rewrite suggestions.</li>
              <li>Maintain your analysis history so you can revisit past drafts.</li>
              <li>Send weekly summary emails and product updates, if you&rsquo;ve opted in.</li>
              <li>Monitor and improve the accuracy of our detection models.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>4. Data Retention</h2>
            <p>
              Draft content and analysis results are stored for as long as your account remains active, or until
              you delete a specific entry from your history. You can request full deletion of your account and
              associated data at any time from the Settings page.
            </p>
          </section>

          <section className={styles.section}>
            <h2>5. Sharing of Information</h2>
            <p>
              We do not sell your data. Draft content is never shared with third parties for marketing purposes.
              We may use trusted infrastructure and analytics providers to operate the service, bound by
              confidentiality obligations.
            </p>
          </section>

          <section className={styles.section}>
            <h2>6. Your Choices</h2>
            <p>
              You can update your notification preferences, download your analysis history, or delete your account
              at any time from Settings. Contact us if you need assistance exercising any of these options.
            </p>
          </section>

          <section className={styles.section}>
            <h2>7. Contact</h2>
            <p>
              Questions about this policy can be sent to our team through the{" "}
              <a href="/contact">Contact page</a>.
            </p>
          </section>
        </AnimateIn>
      </div>
    </div>
  );
}
