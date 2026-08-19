"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./admin-settings.module.css";
import AdminShell from "@/components/AdminShell";
import { isMaintenanceMode, setMaintenanceMode, onAdminDataChange } from "@/lib/admin-data";

export default function WebsiteSettingsPage() {
  const [maintenance, setMaintenance] = useState(false);
  const [strictSpamCheck, setStrictSpamCheck] = useState(true);
  const [newSignupAlerts, setNewSignupAlerts] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    function refresh() {
      setMaintenance(isMaintenanceMode());
    }
    refresh();
    return onAdminDataChange(refresh);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  function handleMaintenanceToggle() {
    const next = !maintenance;
    setMaintenanceMode(next);
    setMaintenance(next);
    setToast(next ? "Maintenance Mode enabled" : "Maintenance Mode disabled");
  }

  return (
    <AdminShell>
      <main className={styles.container}>
        <div className={styles.pageInner}>
        <header className={styles.header}>
          <h1 className={styles.title}>Website Settings</h1>
          <p className={styles.subtitle}>Control public site availability, alerts, and platform-wide preferences.</p>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className="material-symbols-outlined" aria-hidden="true">build</span>
            Maintenance Mode
          </h2>
          <div className={styles.card}>
            <div className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>Enable Maintenance Mode</p>
                <p className={styles.toggleHint}>
                  When on, the public website shows a maintenance page to every visitor except
                  signed-in administrators, who can still reach the full Admin Portal.
                </p>
              </div>
              <button
                type="button"
                className={`${styles.toggle} ${maintenance ? styles.toggleOn : ""}`}
                role="switch"
                aria-checked={maintenance}
                aria-label="Toggle maintenance mode"
                onClick={handleMaintenanceToggle}
              />
            </div>

            {maintenance && (
              <div className={styles.maintenanceBanner}>
                <span className="material-symbols-outlined" aria-hidden="true">info</span>
                <span>
                  Maintenance Mode is currently <strong>ON</strong>. Public visitors are seeing the
                  maintenance screen. Turn this off when the site is ready to go live again.
                </span>
              </div>
            )}
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className="material-symbols-outlined" aria-hidden="true">tune</span>
            Platform Preferences
          </h2>
          <div className={styles.card}>
            <div className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>Strict spam-word detection</p>
                <p className={styles.toggleHint}>Apply stricter tone checks platform-wide for all users.</p>
              </div>
              <button
                type="button"
                className={`${styles.toggle} ${strictSpamCheck ? styles.toggleOn : ""}`}
                role="switch"
                aria-checked={strictSpamCheck}
                aria-label="Toggle strict spam-word detection"
                onClick={() => setStrictSpamCheck((v) => !v)}
              />
            </div>
            <div className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>New signup alerts</p>
                <p className={styles.toggleHint}>Notify administrators whenever a new account is created.</p>
              </div>
              <button
                type="button"
                className={`${styles.toggle} ${newSignupAlerts ? styles.toggleOn : ""}`}
                role="switch"
                aria-checked={newSignupAlerts}
                aria-label="Toggle new signup alerts"
                onClick={() => setNewSignupAlerts((v) => !v)}
              />
            </div>
            <div className={styles.toggleRow}>
              <div>
                <p className={styles.toggleLabel}>Require 2FA for admin accounts</p>
                <p className={styles.toggleHint}>Enforce two-factor authentication for every administrator.</p>
              </div>
              <button
                type="button"
                className={`${styles.toggle} ${twoFactor ? styles.toggleOn : ""}`}
                role="switch"
                aria-checked={twoFactor}
                aria-label="Toggle required two-factor authentication"
                onClick={() => setTwoFactor((v) => !v)}
              />
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>
            <span className="material-symbols-outlined" aria-hidden="true">receipt_long</span>
            System Logs
          </h2>
          <Link href="/admin/logs" className={styles.linkCard}>
            <div className={styles.linkCardLeft}>
              <span className={styles.linkCardIcon} aria-hidden="true">
                <span className="material-symbols-outlined">history</span>
              </span>
              <div>
                <div className={styles.linkCardTitle}>View System Logs</div>
                <div className={styles.linkCardHint}>Audit logins, changes, and platform activity</div>
              </div>
            </div>
            <span className="material-symbols-outlined" aria-hidden="true">chevron_right</span>
          </Link>
        </section>
        </div>
      </main>

      {toast && (
        <div className={styles.toast} role="status">
          <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
          {toast}
        </div>
      )}
    </AdminShell>
  );
}
