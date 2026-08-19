"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./analysis.module.css";
import { resetPassword } from "@/lib/auth";
import { PasswordField } from "@/components/AuthField";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    // No backend yet — this updates the mock account in localStorage.
    resetPassword(password);
    setDone(true);
    setTimeout(() => router.push("/login"), 1800);
  }

  if (done) {
    return (
      <main className={styles.container}>
        <div className={styles.card} style={{ textAlign: "center" }}>
          <span
            className="material-symbols-outlined"
            style={{ fontSize: "2.5rem", color: "#16a34a" }}
          >
            check_circle
          </span>
          <h1 className={styles.title} style={{ marginTop: "0.5rem" }}>Password Updated</h1>
          <p className={styles.subtitle}>Redirecting you to sign in…</p>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={`material-symbols-outlined ${styles.icon}`}>key</span>
          <h1 className={styles.title}>Reset Password</h1>
          <p className={styles.subtitle}>
            Create a new, strong password for your account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>New Password</label>
            <PasswordField
              required
              placeholder="At least 8 characters"
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Confirm New Password</label>
            <PasswordField
              required
              placeholder="Re-enter new password"
              className={styles.input}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>

          {error && (
            <p role="alert" style={{ color: "#ba1a1a", fontSize: "0.85rem", margin: 0 }}>
              {error}
            </p>
          )}

          <button type="submit" className={styles.submitBtn}>
            Update Password
          </button>
        </form>

        <div className={styles.footer}>
          <Link href="/login" className={styles.link}>Back to Sign In</Link>
        </div>
      </div>
    </main>
  );
}
