"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import styles from "./analysis.module.css";
import { login } from "@/lib/auth";
import { adminLogin } from "@/lib/admin-auth";
import { IconInput, PasswordField } from "@/components/AuthField";

// User login form — identical to the original LoginClient content, just
// extracted so it can sit alongside the Admin form under the portal tabs.
function UserLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // NOTE: no backend/database is connected yet — this calls the
    // localStorage-based mock auth in lib/auth.js. Swap in a real API
    // call here once one exists.
    try {
      login({ email, password });
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`${styles.form} ${styles.formAnimate}`}>
      <div className={styles.field}>
        <label className={styles.label}>Email Address</label>
        <IconInput
          icon="mail"
          type="email"
          required
          placeholder="you@company.com"
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label className={styles.label}>Password</label>
          <Link href="/forgot-password" className={styles.forgotLink}>Forgot password?</Link>
        </div>
        <PasswordField
          required
          placeholder="••••••••"
          className={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      {error && (
        <p role="alert" style={{ color: "#ba1a1a", fontSize: "0.85rem", margin: 0 }}>
          {error}
        </p>
      )}

      <button type="submit" className={styles.submitBtn} disabled={loading}>
        {loading ? "Signing in…" : "Sign In"}
      </button>
    </form>
  );
}

// Admin login form — same visual language as the user form, but posts to
// the separate admin session (lib/admin-auth.js) and lands on the Admin
// Dashboard instead of the user dashboard.
function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // NOTE: no backend/database is connected yet — this calls the
    // localStorage-based mock admin auth in lib/admin-auth.js. Swap in a
    // real API call here once one exists.
    try {
      adminLogin({ email, password, remember });
      router.push("/admin/dashboard");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`${styles.form} ${styles.formAnimate}`}>
      <div className={styles.field}>
        <label className={styles.label}>Email Address</label>
        <IconInput
          icon="admin_panel_settings"
          type="email"
          required
          placeholder="admin@mailcraftai.app"
          className={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label className={styles.label}>Password</label>
          <Link href="/forgot-password" className={styles.forgotLink}>Forgot password?</Link>
        </div>
        <PasswordField
          required
          placeholder="••••••••"
          className={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className={styles.betweenRow}>
        <div className={styles.checkboxRow}>
          <input
            id="admin-remember"
            type="checkbox"
            className={styles.checkbox}
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          <label htmlFor="admin-remember" className={styles.checkboxLabel}>Remember me</label>
        </div>
      </div>

      {error && (
        <p role="alert" style={{ color: "#ba1a1a", fontSize: "0.85rem", margin: 0 }}>
          {error}
        </p>
      )}

      <button type="submit" className={styles.submitBtn} disabled={loading}>
        {loading ? "Signing in…" : "Sign In to Admin Portal"}
      </button>

      <div className={styles.footer} style={{ marginTop: 0 }}>
        Need an admin account? <Link href="/admin/signup" className={styles.link}>Sign up</Link>
      </div>
    </form>
  );
}

export default function LoginClient() {
  const searchParams = useSearchParams();
  const [portal, setPortal] = useState("user");

  // Deep-link support: /login?portal=admin opens straight on the Admin
  // tab (used by AdminAuthGate redirects and the sidebar "Logout").
  useEffect(() => {
    if (searchParams.get("portal") === "admin") {
      setPortal("admin");
    }
  }, [searchParams]);

  const isAdmin = portal === "admin";

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={`material-symbols-outlined ${styles.icon}`}>
            {isAdmin ? "admin_panel_settings" : "account_circle"}
          </span>
          <h1 className={styles.title}>{isAdmin ? "Admin Sign In" : "Welcome Back"}</h1>
          <p className={styles.subtitle}>
            {isAdmin
              ? "Sign in to manage users, settings, and system activity."
              : "Sign in to access your saved email drafts and history."}
          </p>
        </div>

        <div className={styles.portalTabs} role="tablist" aria-label="Choose login type">
          <span
            className={`${styles.portalTabIndicator} ${isAdmin ? styles.portalTabIndicatorAdmin : ""}`}
            aria-hidden="true"
          />
          <button
            type="button"
            role="tab"
            aria-selected={!isAdmin}
            className={`${styles.portalTab} ${!isAdmin ? styles.portalTabActive : ""}`}
            onClick={() => setPortal("user")}
          >
            <span className="material-symbols-outlined" aria-hidden="true">person</span>
            User
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isAdmin}
            className={`${styles.portalTab} ${isAdmin ? styles.portalTabActive : ""}`}
            onClick={() => setPortal("admin")}
          >
            <span className="material-symbols-outlined" aria-hidden="true">admin_panel_settings</span>
            Admin
          </button>
        </div>

        {isAdmin ? <AdminLoginForm key="admin" /> : <UserLoginForm key="user" />}

        {!isAdmin && (
          <div className={styles.footer}>
            Don't have an account? <Link href="/signup" className={styles.link}>Sign up</Link>
          </div>
        )}
      </div>
    </main>
  );
}
