"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
// Dedicated admin stylesheet — kept separate from DashboardHeader.module.css
// (the real user Dashboard header) so removing search/notifications here
// never touches the user-facing dashboard.
import styles from "./AdminHeader.module.css";
import { getAdminSession, adminLogout } from "@/lib/admin-auth";

const PAGE_META = {
  "/admin/dashboard": { title: "Admin Dashboard", icon: "dashboard" },
  "/admin/users": { title: "Manage Users", icon: "group" },
  "/admin/packages": { title: "Packages", icon: "bolt" },
  "/admin/site-content": { title: "Site Content", icon: "description" },
  "/admin/settings": { title: "Website Settings", icon: "settings" },
  "/admin/logs": { title: "System Logs", icon: "receipt_long" },
};

export default function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const meta = PAGE_META[pathname] || { title: "Admin Portal", icon: "dashboard" };

  const [session, setSession] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileWrapRef = useRef(null);

  useEffect(() => {
    setSession(getAdminSession());
  }, [pathname]);

  useEffect(() => {
    setProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handlePointerDown(e) {
      if (profileWrapRef.current && !profileWrapRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function handleLogout() {
    adminLogout();
    setProfileOpen(false);
    router.push("/login?portal=admin");
  }

  const initial = (session?.fullName || "A").trim().charAt(0).toUpperCase();

  return (
    <div className={styles.header}>
      <div className={styles.titleGroup}>
        <span className={styles.titleIcon} aria-hidden="true">
          <span className="material-symbols-outlined">{meta.icon}</span>
        </span>
        <span className={styles.title}>{meta.title}</span>
      </div>

      <div className={styles.spacer} />

      {session && (
        <div className={styles.profileWrap} ref={profileWrapRef}>
          <button
            type="button"
            className={styles.profileButton}
            onClick={() => setProfileOpen((o) => !o)}
            aria-haspopup="menu"
            aria-expanded={profileOpen}
          >
            <span className={styles.avatar} aria-hidden="true">
              {initial}
            </span>
            <span className={styles.profileMeta}>
              <span className={styles.profileName}>{session.fullName}</span>
              <span className={styles.profilePlan}>Administrator</span>
            </span>
            <span
              className={`material-symbols-outlined ${styles.chevron} ${profileOpen ? styles.chevronOpen : ""}`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>

          {profileOpen && (
            <div className={styles.profileMenu} role="menu">
              <div className={styles.profileMenuHeader}>
                <span className={styles.avatar} aria-hidden="true">
                  {initial}
                </span>
                <span className={styles.profileMenuInfo}>
                  <span className={styles.profileMenuName}>{session.fullName}</span>
                  {session.email && (
                    <span className={styles.profileMenuEmail}>{session.email}</span>
                  )}
                </span>
              </div>

              <div className={styles.profileMenuDivider} />

              <Link
                href="/admin/settings"
                className={styles.profileMenuItem}
                role="menuitem"
                onClick={() => setProfileOpen(false)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  settings
                </span>
                Website Settings
              </Link>
              <Link
                href="/contact"
                className={styles.profileMenuItem}
                role="menuitem"
                onClick={() => setProfileOpen(false)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  help
                </span>
                Help Centre
              </Link>

              <div className={styles.profileMenuDivider} />

              <button
                type="button"
                className={`${styles.profileMenuItem} ${styles.logoutMenuItem}`}
                role="menuitem"
                onClick={handleLogout}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  logout
                </span>
                Logout
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
