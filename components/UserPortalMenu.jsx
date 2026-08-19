"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./Navbar.module.css";
import { isLoggedIn, getSession, logout, onAuthChange } from "@/lib/auth";
import { isAdminLoggedIn, getAdminSession, adminLogout, onAdminAuthChange } from "@/lib/admin-auth";

const menuLinkStyle = {
  padding: "0.6rem 1rem",
  fontSize: "0.875rem",
  color: "#031b33",
  textDecoration: "none",
  fontWeight: 600,
};

export default function UserPortalMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [session, setSession] = useState(null);
  // Separate admin session — kept alongside (not instead of) the regular
  // user session so an admin who is ALSO signed in as a normal user still
  // sees their normal account menu, just with an extra "Admin Portal"
  // shortcut. An admin-only visitor (no user session) gets an admin-
  // flavoured version of this same menu instead of being shown "Login".
  const [adminSession, setAdminSession] = useState(null);
  const router = useRouter();
  const pathname = usePathname();

  // Check the (temporary, localStorage-based) sessions. There's no backend
  // yet, so this is a stand-in for a real auth check. Re-runs on every
  // route change (pathname) and whenever lib/auth.js or lib/admin-auth.js
  // reports a login/logout/signup, since the Navbar itself never remounts
  // between pages — without this it would keep showing whatever state was
  // true when the app first loaded.
  function refresh() {
    setLoggedIn(isLoggedIn());
    setSession(getSession());
    setAdminSession(isAdminLoggedIn() ? getAdminSession() : null);
  }

  useEffect(refresh, [pathname]);

  useEffect(() => {
    const offAuth = onAuthChange(refresh);
    const offAdminAuth = onAdminAuthChange(refresh);
    return () => {
      offAuth();
      offAdminAuth();
    };
  }, []);

  // "Signed in" for the purposes of this icon means either session is
  // active — an admin browsing the public site is still signed in, just
  // under the admin namespace, and shouldn't be shown a "Login" prompt.
  const signedIn = loggedIn || !!adminSession;
  const adminOnly = !loggedIn && !!adminSession;

  function handleIconClick() {
    if (!signedIn) {
      // No session at all — send the visitor through the auth flow first
      // instead of opening any account menu.
      router.push("/login");
      return;
    }
    setIsOpen((open) => !open);
  }

  function handleSignOut() {
    if (loggedIn) logout();
    if (adminSession) adminLogout();
    setIsOpen(false);
    router.push(adminOnly ? "/login?portal=admin" : "/login");
  }

  const displayName = loggedIn ? session?.name : adminSession?.fullName;

  return (
    <div style={{ position: "relative", display: "inline-block" }}>
      <button
        type="button"
        className={styles.accountButton}
        aria-label={signedIn ? "Account Menu" : "Sign in"}
        onClick={handleIconClick}
      >
        <span
          className={`material-symbols-outlined ${styles.accountIcon}`}
          aria-hidden="true"
        >
          account_circle
        </span>
      </button>

      {isOpen && signedIn && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: "absolute",
            right: 0,
            top: "calc(100% + 8px)",
            backgroundColor: "#fafffffb",
            border: "1px solid #cbd9ea",
            borderRadius: "0.5rem",
            boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
            padding: "0.5rem 0",
            zIndex: 100,
            minWidth: "180px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {displayName && (
            <div
              style={{
                padding: "0.5rem 1rem 0.65rem",
                fontSize: "0.75rem",
                color: "#64748b",
                borderBottom: "1px solid #f1f5f9",
                marginBottom: "0.25rem",
              }}
            >
              Signed in as <strong style={{ color: "#031b33" }}>{displayName}</strong>
              {adminOnly && " (Admin)"}
            </div>
          )}

          {loggedIn && (
            <>
              <Link href="/dashboard" style={menuLinkStyle}>
                Dashboard
              </Link>
              <Link href="/history" style={menuLinkStyle}>
                History
              </Link>
              <Link href="/profile" style={menuLinkStyle}>
                Settings
              </Link>
              <Link href="/billing" style={menuLinkStyle}>
                Billing
              </Link>
            </>
          )}

          {adminSession && (
            <Link href="/admin/dashboard" style={menuLinkStyle}>
              Admin Portal
            </Link>
          )}

          <hr style={{ border: "none", borderTop: "1px solid #f1f5f9", margin: "0.35rem 0" }} />
          <button
            type="button"
            onClick={handleSignOut}
            style={{
              ...menuLinkStyle,
              background: "none",
              border: "none",
              textAlign: "left",
              cursor: "pointer",
              color: "#dc2626",
            }}
          >
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
