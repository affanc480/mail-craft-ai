"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./admin-signup.module.css";
import { adminSignup } from "@/lib/admin-auth";
import { IconInput, PasswordField } from "@/components/AuthField";

export default function AdminSignupClient() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    // NOTE: no backend/database yet — this writes a mock admin account to
    // localStorage via lib/admin-auth.js. Replace with a real signup API
    // call once one exists.
    try {
      adminSignup({ fullName, email, username, password });
      router.push("/login?portal=admin");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={`material-symbols-outlined ${styles.icon}`}>admin_panel_settings</span>
          <h1 className={styles.title}>Create Admin Account</h1>
          <p className={styles.subtitle}>
            Register a new administrator account to manage users, settings, and system activity.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Full Name</label>
            <IconInput
              icon="badge"
              type="text"
              placeholder="Jordan Blake"
              className={styles.input}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Email</label>
            <IconInput
              icon="mail"
              type="email"
              placeholder="admin@mailcraftai.app"
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Username</label>
            <IconInput
              icon="alternate_email"
              type="text"
              placeholder="jordan.admin"
              className={styles.input}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>Password</label>
              <PasswordField
                placeholder="At least 8 characters"
                className={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Confirm Password</label>
              <PasswordField
                placeholder="Re-enter password"
                className={styles.input}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                minLength={8}
                required
              />
            </div>
          </div>

          {error && (
            <p role="alert" style={{ color: "#ba1a1a", fontSize: "0.85rem", margin: 0 }}>
              {error}
            </p>
          )}

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Creating account…" : "Create Admin Account"}
          </button>

          <p className={styles.footer} style={{ marginTop: 0 }}>
            Already an administrator?{" "}
            <Link href="/login?portal=admin" className={styles.link}>
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
