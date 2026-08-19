"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./analysis.module.css";
import { getResetEmail } from "@/lib/auth";

const RESEND_SECONDS = 30;

export default function VerifyOtpPage() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [countdown, setCountdown] = useState(RESEND_SECONDS);
  const inputsRef = useRef([]);

  useEffect(() => {
    setEmail(getResetEmail());
  }, []);

  useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value.slice(-1);
    setOtp(newOtp);
    setError("");

    if (value && index < 5) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const newOtp = [...otp];
    pasted.split("").forEach((digit, i) => {
      newOtp[i] = digit;
    });
    setOtp(newOtp);
    inputsRef.current[Math.min(pasted.length, 5)]?.focus();
  };

  function handleSubmit(e) {
    e.preventDefault();
    // No backend yet, so any fully-entered 6-digit code is accepted — the
    // real check happens once a verification API exists.
    if (otp.some((d) => d === "")) {
      setError("Please enter all 6 digits.");
      return;
    }
    router.push("/reset-password");
  }

  function handleResend() {
    setCountdown(RESEND_SECONDS);
    setOtp(["", "", "", "", "", ""]);
    inputsRef.current[0]?.focus();
  }

  return (
    <main className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <span className={`material-symbols-outlined ${styles.icon}`}>mark_email_read</span>
          <h1 className={styles.title}>Enter OTP Code</h1>
          <p className={styles.subtitle}>
            We've sent a 6-digit verification code to <br />
            <strong>{email || "your email"}</strong>
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.otpRow} onPaste={handlePaste}>
            {otp.map((digit, idx) => (
              <input
                key={idx}
                ref={(el) => (inputsRef.current[idx] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={styles.otpInput}
              />
            ))}
          </div>

          {error && (
            <p role="alert" style={{ color: "#ba1a1a", fontSize: "0.85rem", margin: 0 }}>
              {error}
            </p>
          )}

          <button type="submit" className={styles.submitBtn}>
            Verify Code
          </button>
        </form>

        <div className={styles.footer}>
          {countdown > 0 ? (
            <span>Resend code in 0:{String(countdown).padStart(2, "0")}</span>
          ) : (
            <>
              Didn't receive the code?{" "}
              <button type="button" className={styles.resendBtn} onClick={handleResend}>
                Resend Code
              </button>
            </>
          )}
        </div>

        <div className={styles.footer} style={{ marginTop: "0.5rem" }}>
          <Link href="/forgot-password" className={styles.link}>Use a different email</Link>
        </div>
      </div>
    </main>
  );
}
