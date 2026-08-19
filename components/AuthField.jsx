"use client";

import { useState } from "react";
import styles from "./AuthField.module.css";

// Text/email input with a leading icon. Pass the page's own `.input`
// className so every auth page keeps its existing input styling —
// this just adds the icon and the left padding to make room for it.
export function IconInput({ icon, className, ...props }) {
  return (
    <div className={styles.inputWrap}>
      <span className={styles.inputIcon} aria-hidden="true">
        <span className="material-symbols-outlined">{icon}</span>
      </span>
      <input className={`${className} ${styles.withIcon}`} {...props} />
    </div>
  );
}

// Password input with a lock icon and a show/hide toggle. Same idea:
// takes the page's own `.input` className so styling stays consistent.
export function PasswordField({ className, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={styles.inputWrap}>
      <span className={styles.inputIcon} aria-hidden="true">
        <span className="material-symbols-outlined">lock</span>
      </span>
      <input
        type={visible ? "text" : "password"}
        className={`${className} ${styles.withIcon} ${styles.withToggle}`}
        {...props}
      />
      <button
        type="button"
        className={styles.toggleBtn}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        onClick={() => setVisible((v) => !v)}
      >
        <span className="material-symbols-outlined" aria-hidden="true">
          {visible ? "visibility_off" : "visibility"}
        </span>
      </button>
    </div>
  );
}
