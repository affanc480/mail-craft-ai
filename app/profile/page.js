"use client";

import { useState } from "react";
import styles from "./analysis.module.css";
import AccountShell from "@/components/AccountShell";

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`${styles.toggle} ${checked ? styles.toggleOn : ""}`}
    >
      <span className={styles.toggleThumb} />
    </button>
  );
}

export default function ProfilePage() {
  const [saved, setSaved] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);

  const [prefs, setPrefs] = useState({
    strictSpam: true,
    autoSubject: true,
    casualTone: false,
    weeklySummary: true,
    productUpdates: false,
  });

  const setPref = (key) => (value) => setPrefs((p) => ({ ...p, [key]: value }));

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    setPasswordSaved(true);
    setTimeout(() => setPasswordSaved(false), 3000);
  };

  return (
    <AccountShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Settings</h1>
          <p className={styles.subtitle}>
            Manage your personal information, security, and workspace preferences.
          </p>
        </header>

        <div className={styles.layout}>
          {/* Profile summary card */}
          <section className={styles.profileBanner}>
            <div className={styles.avatarLg}>
              <span className="material-symbols-outlined" aria-hidden="true">
                person
              </span>
            </div>
            <div className={styles.profileBannerText}>
              <h2 className={styles.userName}>Alex Morgan</h2>
              <p className={styles.userRole}>alex@company.com</p>
            </div>
            <span className={styles.planBadge}>
              <span className="material-symbols-outlined" aria-hidden="true">
                workspace_premium
              </span>
              Pro Plan
            </span>
          </section>

          {/* Profile info */}
          <section className={styles.card}>
            <div className={styles.sectionHead}>
              <span className={`material-symbols-outlined ${styles.sectionIcon}`} aria-hidden="true">
                badge
              </span>
              <div>
                <h3 className={styles.sectionTitle}>Personal Information</h3>
                <p className={styles.sectionHint}>Update your name and contact details.</p>
              </div>
            </div>

            {saved && (
              <div className={styles.alert}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                Profile updated successfully!
              </div>
            )}

            <form onSubmit={handleProfileSubmit} className={styles.form}>
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label className={styles.label}>First Name</label>
                  <input type="text" defaultValue="Alex" className={styles.input} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Last Name</label>
                  <input type="text" defaultValue="Morgan" className={styles.input} />
                </div>
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label className={styles.label}>Email Address</label>
                  <input type="email" defaultValue="alex@company.com" className={styles.input} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Company</label>
                  <input type="text" defaultValue="Cyverix Solutions" className={styles.input} />
                </div>
              </div>

              <div className={styles.btnRow}>
                <button type="button" className={styles.cancelBtn}>
                  Cancel
                </button>
                <button type="submit" className={styles.saveBtn}>
                  Save Changes
                </button>
              </div>
            </form>
          </section>

          {/* Security */}
          <section className={styles.card}>
            <div className={styles.sectionHead}>
              <span className={`material-symbols-outlined ${styles.sectionIcon}`} aria-hidden="true">
                lock
              </span>
              <div>
                <h3 className={styles.sectionTitle}>Security</h3>
                <p className={styles.sectionHint}>Change your password to keep your account safe.</p>
              </div>
            </div>

            {passwordSaved && (
              <div className={styles.alert}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                Password updated successfully!
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className={styles.form}>
              <div className={styles.field}>
                <label className={styles.label}>Current Password</label>
                <input type="password" placeholder="••••••••" className={styles.input} />
              </div>
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label className={styles.label}>New Password</label>
                  <input type="password" placeholder="At least 8 characters" className={styles.input} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Confirm New Password</label>
                  <input type="password" placeholder="Re-enter new password" className={styles.input} />
                </div>
              </div>
              <div className={styles.btnRow}>
                <button type="submit" className={styles.saveBtn}>
                  Update Password
                </button>
              </div>
            </form>
          </section>

          {/* Analysis preferences */}
          <section className={styles.card}>
            <div className={styles.sectionHead}>
              <span className={`material-symbols-outlined ${styles.sectionIcon}`} aria-hidden="true">
                tune
              </span>
              <div>
                <h3 className={styles.sectionTitle}>Analysis Preferences</h3>
                <p className={styles.sectionHint}>Fine-tune how the humanizer analyzes your drafts.</p>
              </div>
            </div>

            <div className={styles.toggleList}>
              <div className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>Strict spam-word detection</p>
                  <p className={styles.toggleHint}>
                    Flag borderline words that some filters treat as spam triggers.
                  </p>
                </div>
                <Toggle
                  checked={prefs.strictSpam}
                  onChange={setPref("strictSpam")}
                  label="Strict spam-word detection"
                />
              </div>
              <div className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>Auto-generate subject lines</p>
                  <p className={styles.toggleHint}>
                    Suggest 3 subject lines every time you run an analysis.
                  </p>
                </div>
                <Toggle
                  checked={prefs.autoSubject}
                  onChange={setPref("autoSubject")}
                  label="Auto-generate subject lines"
                />
              </div>
              <div className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>Casual tone bias</p>
                  <p className={styles.toggleHint}>
                    Prefer more conversational rewrites over formal ones.
                  </p>
                </div>
                <Toggle
                  checked={prefs.casualTone}
                  onChange={setPref("casualTone")}
                  label="Casual tone bias"
                />
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section className={styles.card}>
            <div className={styles.sectionHead}>
              <span className={`material-symbols-outlined ${styles.sectionIcon}`} aria-hidden="true">
                notifications
              </span>
              <div>
                <h3 className={styles.sectionTitle}>Notifications</h3>
                <p className={styles.sectionHint}>Choose what you hear from us, and how often.</p>
              </div>
            </div>

            <div className={styles.toggleList}>
              <div className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>Weekly summary email</p>
                  <p className={styles.toggleHint}>A recap of your average Vibe Score each week.</p>
                </div>
                <Toggle
                  checked={prefs.weeklySummary}
                  onChange={setPref("weeklySummary")}
                  label="Weekly summary email"
                />
              </div>
              <div className={styles.toggleRow}>
                <div>
                  <p className={styles.toggleLabel}>Product updates</p>
                  <p className={styles.toggleHint}>
                    New features and improvements to the analysis engine.
                  </p>
                </div>
                <Toggle
                  checked={prefs.productUpdates}
                  onChange={setPref("productUpdates")}
                  label="Product updates"
                />
              </div>
            </div>
          </section>

          {/* Danger zone */}
          <section className={`${styles.card} ${styles.dangerCard}`}>
            <div className={styles.sectionHead}>
              <span className={`material-symbols-outlined ${styles.sectionIcon} ${styles.dangerIcon}`} aria-hidden="true">
                warning
              </span>
              <div>
                <h3 className={`${styles.sectionTitle} ${styles.dangerTitle}`}>Danger Zone</h3>
                <p className={styles.sectionHint}>Permanently remove your account and all saved analyses.</p>
              </div>
            </div>
            <div className={styles.btnRow}>
              <button type="button" className={styles.dangerBtn}>
                Delete Account
              </button>
            </div>
          </section>
        </div>
      </main>
    </AccountShell>
  );
}
