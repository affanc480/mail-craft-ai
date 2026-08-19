"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
// Reuses the exact same stylesheet as the user dashboard sidebar so
// margins, padding, widths, and hover/active states stay pixel-identical.
import styles from "./DashboardSidebar.module.css";
import { adminLogout, getAdminSession } from "@/lib/admin-auth";
import logoMark from "@/public/logo-mark.png";

const NAV_SECTIONS = [
  {
    items: [
      { href: "/admin/dashboard", label: "Dashboard", icon: "dashboard" },
      { href: "/admin/users", label: "Manage Users", icon: "group" },
    ],
  },
  {
    items: [
      { href: "/admin/tools", label: "AI Tools", icon: "smart_toy" },
      { href: "/admin/packages", label: "Packages", icon: "bolt" },
      { href: "/admin/site-content", label: "Site Content", icon: "description" },
    ],
  },
  {
    items: [
      { href: "/admin/settings", label: "Website Settings", icon: "settings" },
      { href: "/admin/logs", label: "System Logs", icon: "receipt_long" },
    ],
  },
];

function currentPageLabel(pathname) {
  for (const section of NAV_SECTIONS) {
    const match = section.items.find((item) => item.href === pathname);
    if (match) return match.label;
  }
  return "Admin Portal";
}

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(null);

  useEffect(() => {
    setSession(getAdminSession());
  }, [pathname]);

  const initial = (session?.fullName || "A").trim().charAt(0).toUpperCase();

  function handleLogout() {
    adminLogout();
    setOpen(false);
    router.push("/login?portal=admin");
  }

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <div className={styles.mobileBar}>
        <button
          type="button"
          className={styles.mobileMenuBtn}
          aria-label="Open admin menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            menu
          </span>
        </button>
        <span className={styles.mobileTitle}>{currentPageLabel(pathname)}</span>
      </div>

      {open && (
        <div
          className={styles.backdrop}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`${styles.sidebar} ${open ? styles.sidebarOpen : ""}`}
        aria-hidden={!open ? undefined : false}
      >
        <div className={styles.brand}>
          <Link
            href="/admin/dashboard"
            className={styles.brandLink}
            onClick={() => setOpen(false)}
            title="MailCraft AI Admin"
          >
            <span className={styles.brandMark} aria-hidden="true">
              <Image src={logoMark} alt="" fill sizes="32px" priority />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>MailCraft AI</span>
              <span className={styles.brandSub}>Admin Portal</span>
            </span>
          </Link>
          <button
            type="button"
            className={styles.closeBtn}
            aria-label="Close admin menu"
            onClick={() => setOpen(false)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {session && (
          <div className={styles.userPanel} title={`${session.fullName} — Administrator`}>
            <span className={styles.userAvatar} aria-hidden="true">
              {initial}
            </span>
            <span className={styles.userInfo}>
              <span className={styles.userName}>{session.fullName}</span>
              <span className={styles.userPlan}>Administrator</span>
            </span>
          </div>
        )}

        <nav className={styles.nav}>
          {NAV_SECTIONS.map((section, i) => (
            <div key={i} className={styles.section}>
              {section.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`${styles.navItem} ${active ? styles.navItemActive : ""}`}
                    onClick={() => setOpen(false)}
                    title={item.label}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className={styles.navLabel}>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className={styles.bottomSection}>
          <Link
            href="/"
            className={styles.navItem}
            onClick={() => setOpen(false)}
            title="Go to Website"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              home
            </span>
            <span className={styles.navLabel}>Go to Website</span>
          </Link>
          <Link
            href="/contact"
            className={styles.navItem}
            onClick={() => setOpen(false)}
            title="Help Centre"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              help
            </span>
            <span className={styles.navLabel}>Help Centre</span>
          </Link>
          <button
            type="button"
            className={`${styles.navItem} ${styles.logoutItem}`}
            onClick={handleLogout}
            title="Logout"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              logout
            </span>
            <span className={styles.navLabel}>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
