"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./DashboardSidebar.module.css";
import { logout, getSession } from "@/lib/auth";
import { TOOLS } from "@/lib/tools-nav";
import { getActiveTools, onAdminDataChange } from "@/lib/admin-data";
import logoMark from "@/public/logo-mark.png";

// Everything except the "AI Tools" section is fixed. The tools section is
// built dynamically per-render from whatever the admin has enabled, named,
// and ordered under Admin Portal → AI Tools — so an admin toggling a tool
// off, on, or renaming it is reflected here without any other code change.
function buildNavSections(tools) {
  return [
    {
      items: [{ href: "/dashboard", label: "Dashboard", icon: "dashboard" }],
    },
    {
      items: tools.map((tool) => ({ href: tool.href, label: tool.title, icon: tool.icon })),
    },
    {
      items: [
        { href: "/history", label: "History", icon: "history" },
        { href: "/saved-drafts", label: "Saved Drafts", icon: "drafts" },
      ],
    },
    {
      items: [
        { href: "/usage", label: "Usage", icon: "monitoring" },
        { href: "/billing", label: "Subscription & Billing", icon: "credit_card" },
      ],
    },
    {
      items: [
        // { href: "/notifications", label: "Notifications", icon: "notifications" },
        { href: "/profile", label: "Settings", icon: "settings" },
      ],
    },
  ];
}

// const COLLAPSE_KEY = "eh_sidebar_collapsed";

function currentPageLabel(sections, pathname) {
  for (const section of sections) {
    const match = section.items.find((item) => item.href === pathname);
    if (match) return match.label;
  }
  return "Dashboard";
}

export default function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(null);
  // Same server/client-match trick as ToolsMenu: start from the static
  // tool list, then swap in the admin-configured (enabled/renamed/
  // reordered) set on mount and whenever the admin changes it.
  const [tools, setTools] = useState(TOOLS);
  // const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    function refresh() {
      setTools(getActiveTools());
    }
    refresh();
    return onAdminDataChange(refresh);
  }, []);

  const navSections = buildNavSections(tools);

  // useEffect(() => {
  //   setSession(getSession());
  // }, [pathname]);

  // // Restore the desktop collapsed/expanded preference. Purely cosmetic
  // // (display only) — never affects routing or auth.
  // useEffect(() => {
  //   if (typeof window === "undefined") return;
  //   setCollapsed(window.localStorage.getItem(COLLAPSE_KEY) === "1");
  // }, []);

  // function toggleCollapsed() {
  //   setCollapsed((prev) => {
  //     const next = !prev;
  //     if (typeof window !== "undefined") {
  //       window.localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
  //     }
  //     return next;
  //   });
  // }

  const initial = (session?.name || "?").trim().charAt(0).toUpperCase();

  function handleLogout() {
    logout();
    setOpen(false);
    router.push("/login");
  }

  // Always start each new page on a closed drawer.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Prevent the page behind the drawer from scrolling while it's open.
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
      {/* Mobile-only bar: shows the current section and opens the drawer */}
      <div className={styles.mobileBar}>
        <button
          type="button"
          className={styles.mobileMenuBtn}
          aria-label="Open account menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            menu
          </span>
        </button>
        <span className={styles.mobileTitle}>{currentPageLabel(navSections, pathname)}</span>
      </div>

      {/* Tap-outside-to-close backdrop, mobile only */}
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
            href="/dashboard"
            className={styles.brandLink}
            onClick={() => setOpen(false)}
            title="MailCraft AI"
          >
            <span className={styles.brandMark} aria-hidden="true">
              <Image src={logoMark} alt="" fill sizes="32px" priority />
            </span>
            <span className={styles.brandText}>
              <span className={styles.brandName}>MailCraft AI</span>
              <span className={styles.brandSub}>Premium AI Suite</span>
            </span>
          </Link>
          <button
            type="button"
            className={styles.closeBtn}
            aria-label="Close account menu"
            onClick={() => setOpen(false)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {session && (
          <Link
            href="/profile"
            className={styles.userPanel}
            onClick={() => setOpen(false)}
            title={`${session.name} — ${session.plan || "Free"} Plan`}
          >
            <span className={styles.userAvatar} aria-hidden="true">
              {initial}
            </span>
            <span className={styles.userInfo}>
              <span className={styles.userName}>{session.name}</span>
              <span className={styles.userPlan}>{session.plan || "Free"} Plan</span>
            </span>
            <span className={`material-symbols-outlined ${styles.userChevron}`} aria-hidden="true">
              chevron_right
            </span>
          </Link>
        )}

        <nav className={styles.nav}>
          {navSections.map((section, i) => (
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
            title="Help Center"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              help
            </span>
            <span className={styles.navLabel}>Help Center</span>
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

          {/* Desktop-only collapse/expand affordance — purely visual state,
              persisted locally so it "sticks" across page navigations. */}
          {/* <button
            type="button"
            className={`${styles.navItem} ${styles.collapseToggle}`}
            onClick={toggleCollapsed}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {collapsed ? "chevron_right" : "chevron_left"}
            </span>
            <span className={styles.navLabel}>{collapsed ? "Expand" : "Collapse"}</span>
          </button> */}
        </div>
      </aside>
    </>
  );
}
