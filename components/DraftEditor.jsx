"use client";

import styles from "./DraftEditor.module.css";

export default function DraftEditor({ value, onChange, placeholder }) {
  const handleClear = () => onChange("");

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) onChange(text);
    } catch {
      // Clipboard access denied or unsupported — fail silently,
      // the user can still paste manually with Ctrl/Cmd+V.
    }
  };

  return (
    <div className={styles.wrapper}>
      <label htmlFor="email-draft" className="visually-hidden">
        Email content
      </label>
      <textarea
        id="email-draft"
        className={styles.textarea}
        rows={12}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className={styles.controls}>
        <button
          type="button"
          className={styles.controlButton}
          title="Clear all"
          aria-label="Clear all"
          onClick={handleClear}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            delete
          </span>
        </button>
        <button
          type="button"
          className={styles.controlButton}
          title="Paste from clipboard"
          aria-label="Paste from clipboard"
          onClick={handlePaste}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            content_paste
          </span>
        </button>
      </div>
    </div>
  );
}
