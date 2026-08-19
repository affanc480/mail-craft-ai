"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { isMaintenanceMode, onAdminDataChange } from "@/lib/admin-data";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import logoMark from "@/public/logo-mark.png";
import styles from "./MaintenanceGate.module.css";

// Routes that must stay reachable even while maintenance mode is on —
// otherwise an admin could never log in to turn it back off.
const ALWAYS_ALLOWED = ["/login", "/admin"];

function isAlwaysAllowed(pathname) {
  return ALWAYS_ALLOWED.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

// Wraps the public (non-admin) site. When an admin has switched Maintenance
// Mode on from Website Settings, every public visitor sees a maintenance
// screen instead of the site — admins stay able to sign in and reach the
// Admin Portal to switch it back off.
export default function MaintenanceGate({ pathname, children }) {
  const [ready, setReady] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    function evaluate() {
      const shouldBlock = isMaintenanceMode() && !isAlwaysAllowed(pathname) && !isAdminLoggedIn();
      setBlocked(shouldBlock);
      setReady(true);
    }
    evaluate();
    return onAdminDataChange(evaluate);
  }, [pathname]);

  if (!ready) return null;

  if (blocked) {
    return (
      <main className={styles.wrap}>
        <div className={styles.card}>
          <span className={styles.logoMark} aria-hidden="true">
            <Image src={logoMark} alt="" fill sizes="52px" priority />
          </span>
          <span className={`material-symbols-outlined ${styles.icon}`} aria-hidden="true">
            build
          </span>
          <h1 className={styles.title}>We&rsquo;ll be right back</h1>
          <p className={styles.subtitle}>
            MailCraft AI is currently undergoing scheduled maintenance. We&rsquo;re working to
            get things back up and running as quickly as possible — thanks for your patience.
          </p>
          <a href="/login" className={styles.adminLink}>
            Administrator sign in
          </a>
        </div>
      </main>
    );
  }

  return children;
}
