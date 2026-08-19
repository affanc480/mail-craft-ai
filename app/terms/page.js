import AnimateIn from "@/components/AnimateIn";
import styles from "../legal.module.css";

export const metadata = {
  title: "Terms of Service",
  description:
    "The MailCraft AI Terms of Service: account responsibilities, acceptable use, subscription billing, and disclaimers for our AI email tone checker and rewriting assistant.",
  alternates: {
    canonical: "/terms",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Terms of Service | MailCraft AI",
    description:
      "Account responsibilities, acceptable use, billing, and disclaimers for MailCraft AI.",
    url: "/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <span className={`material-symbols-outlined ${styles.headerIcon}`} aria-hidden="true">
            description
          </span>
          <h1 className={styles.title}>Terms of Service</h1>
          <p className={styles.updated}>Last updated: July 1, 2026</p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.body}>
          <section className={styles.section}>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By creating an account or using MailCraft AI, you agree to these Terms of Service. If you do not
              agree, please do not use the product.
            </p>
          </section>

          <section className={styles.section}>
            <h2>2. Description of Service</h2>
            <p>
              MailCraft AI analyzes email drafts you submit and returns a Vibe Score, flagged sentences, and
              suggested rewrites intended to help your emails read as more natural and less likely to trigger spam
              filters. Suggestions are generated automatically and should be reviewed before sending.
            </p>
          </section>

          <section className={styles.section}>
            <h2>3. Account Responsibilities</h2>
            <ul>
              <li>You are responsible for keeping your login credentials secure.</li>
              <li>You must be at least 16 years old to create an account.</li>
              <li>You agree not to submit content that is unlawful, abusive, or infringes on others&rsquo; rights.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>4. Acceptable Use</h2>
            <p>You agree not to use MailCraft AI to:</p>
            <ul>
              <li>Generate spam, phishing content, or deceptive outreach at scale.</li>
              <li>Reverse-engineer or attempt to extract the underlying analysis models.</li>
              <li>Interfere with the availability or security of the service.</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>5. Subscription &amp; Billing</h2>
            <p>
              Paid plans renew automatically at the end of each billing cycle unless cancelled beforehand from
              Settings. Fees are non-refundable except where required by law.
            </p>
          </section>

          <section className={styles.section}>
            <h2>6. Disclaimer</h2>
            <p>
              MailCraft AI is provided &ldquo;as is.&rdquo; Vibe Scores and rewrite suggestions are generated
              automatically and are not guaranteed to be accurate, appropriate, or free of errors. You remain
              responsible for the content of any email you send.
            </p>
          </section>

          <section className={styles.section}>
            <h2>7. Changes to These Terms</h2>
            <p>
              We may update these Terms from time to time. Continued use of the service after changes take effect
              constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section className={styles.section}>
            <h2>8. Contact</h2>
            <p>
              Questions about these Terms can be sent to our team through the{" "}
              <a href="/contact">Contact page</a>.
            </p>
          </section>
        </AnimateIn>
      </div>
    </div>
  );
}
