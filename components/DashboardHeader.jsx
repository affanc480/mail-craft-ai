"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import styles from "./DashboardHeader.module.css";
import { getSession, logout } from "@/lib/auth";

const PAGE_META = {
  "/dashboard": { title: "Dashboard", icon: "dashboard" },
  "/": { title: "Humanizer", icon: "auto_awesome" },
  "/history": { title: "History", icon: "history" },
  "/saved-drafts": { title: "Saved Drafts", icon: "drafts" },
  "/usage": { title: "Usage", icon: "monitoring" },
  "/billing": { title: "Subscription & Billing", icon: "credit_card" },
  // "/notifications": { title: "Notifications", icon: "notifications" },
  "/profile": { title: "Settings", icon: "settings" },
  "/help": { title: "Help", icon: "help" },
};

// Quick-nav index for the header search field — every destination already
// reachable from the sidebar, just searchable by label from anywhere.
const SEARCH_INDEX = [
  { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { label: "Humanizer", href: "/", icon: "auto_awesome" },
  { label: "History", href: "/history", icon: "history" },
  { label: "Saved Drafts", href: "/saved-drafts", icon: "drafts" },
  { label: "Usage", href: "/usage", icon: "monitoring" },
  { label: "Subscription & Billing", href: "/billing", icon: "credit_card" },
  // { label: "Notifications", href: "/notifications", icon: "notifications" },
  { label: "Settings", href: "/profile", icon: "settings" },
  { label: "Help Center", href: "/help", icon: "help" },
];

// Dedicated header for the account/dashboard area — lives inside the
// content column (see AccountShell) so it never overlaps the sidebar.
// Hidden below 900px in favor of the sidebar's own mobile bar (see
// DashboardSidebar.jsx), so account access on mobile still happens
// through the drawer instead of being duplicated here.
export default function DashboardHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const meta = PAGE_META[pathname] || { title: "Dashboard", icon: "dashboard" };

  const [session, setSession] = useState(null);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const searchWrapRef = useRef(null);
  const profileWrapRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    setSession(getSession());
  }, [pathname]);

  // Close any open panel whenever the route changes.
  useEffect(() => {
    setProfileOpen(false);
    setSearchOpen(false);
    setQuery("");
  }, [pathname]);

  // Dismiss on outside click, Escape, and wire up the Cmd/Ctrl+K shortcut
  // to focus search — standard premium-SaaS quick-nav behaviour.
  useEffect(() => {
    function handlePointerDown(e) {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
      if (profileWrapRef.current && !profileWrapRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setProfileOpen(false);
        searchInputRef.current?.blur();
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return SEARCH_INDEX.filter((item) => item.label.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  function goTo(href) {
    setQuery("");
    setSearchOpen(false);
    router.push(href);
  }

  function handleSearchKeyDown(e) {
    if (e.key === "Enter" && results.length > 0) {
      goTo(results[0].href);
    }
  }

  function handleLogout() {
    logout();
    setProfileOpen(false);
    router.push("/login");
  }

  const initial = (session?.name || "?").trim().charAt(0).toUpperCase();

  return (
    <div className={styles.header}>
      <div className={styles.titleGroup}>
        <span className={styles.titleIcon} aria-hidden="true">
          <span className="material-symbols-outlined">{meta.icon}</span>
        </span>
        <span className={styles.title}>{meta.title}</span>
      </div>

      <div className={styles.spacer} />

      <div className={styles.searchWrap} ref={searchWrapRef}>
        <span className="material-symbols-outlined" aria-hidden="true">
          search
        </span>
        <input
          ref={searchInputRef}
          type="text"
          className={styles.searchInput}
          placeholder="Search dashboard…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSearchOpen(true);
          }}
          onFocus={() => setSearchOpen(true)}
          onKeyDown={handleSearchKeyDown}
          aria-label="Search dashboard"
        />
        <kbd className={styles.searchKbd}>⌘K</kbd>

        {searchOpen && results.length > 0 && (
          <div className={styles.searchResults} role="listbox">
            {results.map((item) => (
              <button
                key={item.href}
                type="button"
                className={styles.searchResultItem}
                onClick={() => goTo(item.href)}
                role="option"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* <Link
        href="/notifications"
        className={`${styles.iconButton} ${pathname === "/notifications" ? styles.iconButtonActive : ""}`}
        aria-label="Notifications"
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          notifications
        </span>
        <span className={styles.notifDot} aria-hidden="true" />
      </Link> */}

      {session && (
        <div className={styles.profileWrap} ref={profileWrapRef}>
          {/* <button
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
              <span className={styles.profileName}>{session.name}</span>
              <span className={styles.profilePlan}>{session.plan || "Free"} Plan</span>
            </span>
            <span
              className={`material-symbols-outlined ${styles.chevron} ${profileOpen ? styles.chevronOpen : ""}`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button> */}

          {profileOpen && (
            <div className={styles.profileMenu} role="menu">
              <div className={styles.profileMenuHeader}>
                <span className={styles.avatar} aria-hidden="true">
                  {initial}
                </span>
                <span className={styles.profileMenuInfo}>
                  <span className={styles.profileMenuName}>{session.name}</span>
                  {session.email && (
                    <span className={styles.profileMenuEmail}>{session.email}</span>
                  )}
                </span>
              </div>

              <div className={styles.profileMenuDivider} />

              <Link
                href="/profile"
                className={styles.profileMenuItem}
                role="menuitem"
                onClick={() => setProfileOpen(false)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  settings
                </span>
                Settings
              </Link>
              <Link
                href="/billing"
                className={styles.profileMenuItem}
                role="menuitem"
                onClick={() => setProfileOpen(false)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  credit_card
                </span>
                Billing
              </Link>
              <Link
                href="/help"
                className={styles.profileMenuItem}
                role="menuitem"
                onClick={() => setProfileOpen(false)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  help
                </span>
                Help Center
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
