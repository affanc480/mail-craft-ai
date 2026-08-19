"use client";

import { useState } from "react";
import Button from "@/components/Button";
import styles from "./contact.module.css";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.formCard}>
        <div className={styles.successState}>
          <span className="material-symbols-outlined" aria-hidden="true">
            check_circle
          </span>
          <h2>Message sent</h2>
          <p>Thanks for reaching out — our team will get back to you within one business day.</p>
        </div>
      </div>
    );
  }

  return (
    <form className={styles.formCard} onSubmit={handleSubmit}>
      <div className={styles.fieldRow}>
        <div className={styles.field}>
          <label htmlFor="name" className={styles.label}>
            Name
          </label>
          <input id="name" name="name" type="text" className={styles.input} placeholder="John Doe" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="email" className={styles.label}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={styles.input}
            placeholder="john@example.com"
            required
          />
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="topic" className={styles.label}>
          Topic
        </label>
        <select id="topic" name="topic" className={styles.input} defaultValue="general">
          <option value="general">General question</option>
          <option value="billing">Billing</option>
          <option value="bug">Report a bug</option>
          <option value="feature">Feature request</option>
        </select>
      </div>

      <div className={styles.field}>
        <label htmlFor="message" className={styles.label}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          className={styles.textarea}
          rows={6}
          placeholder="How can we help?"
          required
        />
      </div>

      <Button type="submit" variant="primary" icon="send" fullWidthOnMobile>
        Send Message
      </Button>
    </form>
  );
}
