"use client";

import { useState } from "react";
import styles from "./analysis.module.css";

export default function FaqAccordion({ faqs }) {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className={styles.faqList}>
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div key={idx} className={styles.faqItem}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className={styles.faqQuestion}
              aria-expanded={isOpen}
            >
              <div className={styles.questionText}>
                <span className={styles.categoryBadge}>{faq.category}</span>
                <span>{faq.q}</span>
              </div>
              <span className={`material-symbols-outlined ${styles.icon}`} aria-hidden="true">
                {isOpen ? "expand_less" : "expand_more"}
              </span>
            </button>
            {isOpen && <div className={styles.faqAnswer}>{faq.a}</div>}
          </div>
        );
      })}
    </div>
  );
}
