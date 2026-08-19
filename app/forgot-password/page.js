"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./analysis.module.css";
import { requestPasswordReset } from "@/lib/auth";
import { IconInput } from "@/components/AuthField";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    // No email service/backend yet — this just remembers the email for the
    // next step and moves on to OTP verification.
    requestPasswordReset(email);
    router.push("/verify-otp");
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={`material-symbols-outlined ${styles.icon}`}>lock_reset</span>
          <h1 className={styles.title}>Forgot Password?</h1>
          <p className={styles.subtitle}>
            Enter your email address and we'll send you an OTP verification code.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Registered Email</label>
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

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? "Sending…" : "Send Verification Code"}
          </button>
        </form>

        <div className={styles.footer}>
          Remembered your password? <Link href="/login" className={styles.link}>Back to Sign In</Link>
        </div>
      </div>
    </main>
  );
}
