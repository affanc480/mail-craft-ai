"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./analysis.module.css";
import Link from "next/link";
import { signup } from "@/lib/auth";
import { IconInput, PasswordField } from "@/components/AuthField";

export default function SignupClient() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // NOTE: no backend/database yet — this writes a mock account to
    // localStorage via lib/auth.js. Replace with a real signup API call
    // once one exists.
    try {
      signup({ name: `${firstName} ${lastName}`.trim(), email, password });
      router.push("/login");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={`material-symbols-outlined ${styles.icon}`}>person_add</span>
          <h1 className={styles.title}>Create an Account</h1>
          <p className={styles.subtitle}>
            Start humanizing your emails and boosting reply rates today.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label className={styles.label}>First Name</label>
              <input
                type="text"
                placeholder="Alex"
                className={styles.input}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Last Name</label>
              <input
                type="text"
                placeholder="Morgan"
                className={styles.input}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Work Email</label>
            <IconInput
              icon="mail"
              type="email"
              placeholder="alex@company.com"
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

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

          {error && (
            <p role="alert" style={{ color: "#ba1a1a", fontSize: "0.85rem", margin: 0 }}>
              {error}
            </p>
          )}

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Creating account…" : "Get Started Free"}
          </button>

          <p className={styles.footer} style={{ marginTop: 0 }}>
            Already have an account?{" "}
            <Link href="/login" className={styles.link}>
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}
