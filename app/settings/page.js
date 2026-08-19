import AnimateIn from "@/components/AnimateIn";
import styles from "./settings.module.css";

export const metadata = {
  title: "Settings",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SettingsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Settings</h1>
          <p className={styles.subtitle}>Manage your account, workspace, and analysis preferences.</p>
        </AnimateIn>

        <AnimateIn as="section" direction="up" delay={80} className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className="material-symbols-outlined" aria-hidden="true">
              account_circle
            </span>
            Profile
          </h2>
          <div className={styles.card}>
            <div className={styles.profileRow}>
              <div className={styles.avatar}>AC</div>
              <div>
                <p className={styles.profileName}>Affan Chaudhry</p>
                <p className={styles.profileEmail}>{"affanc480@gmail.com"}</p>
              </div>
            </div>
            <div className={styles.fieldGrid}>
              <div className={styles.field}>
                <label className={styles.label}>Full name</label>
                <input className={styles.input} defaultValue="Affan Chaudhry" readOnly />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Email</label>
                <input className={styles.input} defaultValue="affanc480@gmail.com" readOnly />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Company</label>
                <input className={styles.input} defaultValue="Cyverix Solutions" readOnly />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Plan</label>
                <input className={styles.input} defaultValue="Pro — Monthly" readOnly />
              </div>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn as="section" direction="up" delay={160} className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className="material-symbols-outlined" aria-hidden="true">
              tune
            </span>
            Analysis Preferences
          </h2>
          <div className={styles.card}>
            <div className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>Strict spam-word detection</p>
                <p className={styles.toggleHint}>Flag borderline words that some filters treat as spam triggers.</p>
              </div>
              <span className={`${styles.toggle} ${styles.toggleOn}`} aria-hidden="true" />
            </div>
            <div className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>Auto-generate subject lines</p>
                <p className={styles.toggleHint}>Suggest 3 subject lines every time you run an analysis.</p>
              </div>
              <span className={`${styles.toggle} ${styles.toggleOn}`} aria-hidden="true" />
            </div>
            <div className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>Casual tone bias</p>
                <p className={styles.toggleHint}>Prefer more conversational rewrites over formal ones.</p>
              </div>
              <span className={styles.toggle} aria-hidden="true" />
            </div>
          </div>
        </AnimateIn>

        <AnimateIn as="section" direction="up" delay={240} className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className="material-symbols-outlined" aria-hidden="true">
              notifications
            </span>
            Notifications
          </h2>
          <div className={styles.card}>
            <div className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>Weekly summary email</p>
                <p className={styles.toggleHint}>A recap of your average Vibe Score each week.</p>
              </div>
              <span className={`${styles.toggle} ${styles.toggleOn}`} aria-hidden="true" />
            </div>
            <div className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>Product updates</p>
                <p className={styles.toggleHint}>New features and improvements to the analysis engine.</p>
              </div>
              <span className={styles.toggle} aria-hidden="true" />
            </div>
          </div>
        </AnimateIn>

        <AnimateIn as="section" direction="up" delay={320} className={styles.section}>
          <h2 className={`${styles.sectionTitle} ${styles.dangerTitle}`}>
            <span className="material-symbols-outlined" aria-hidden="true">
              warning
            </span>
            Danger Zone
          </h2>
          <div className={`${styles.card} ${styles.dangerCard}`}>
            <div>
              <p className={styles.toggleLabel}>Delete account</p>
              <p className={styles.toggleHint}>Permanently remove your account and all saved analyses.</p>
            </div>
            <button type="button" className={styles.dangerButton}>
              Delete Account
            </button>
          </div>
        </AnimateIn>
      </div>
    </div>
  );
}
