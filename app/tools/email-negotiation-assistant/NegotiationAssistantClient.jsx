"use client";

import { useState } from "react";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const NEGOTIATION_TYPES = [
  { label: "Salary", icon: "payments", noun: "salary" },
  { label: "Price", icon: "sell", noun: "price" },
  { label: "Project Scope", icon: "assignment", noun: "project scope" },
  { label: "Deadline", icon: "event", noun: "timeline" },
  { label: "Contract", icon: "description", noun: "contract terms" },
  { label: "Refund", icon: "currency_exchange", noun: "refund" },
  { label: "Payment Terms", icon: "receipt_long", noun: "payment terms" },
];

const REASON_HINTS = {
  Salary: "based on my experience and the market range for this role",
  Price: "given the scope of work and the value this delivers",
  "Project Scope": "given the additional work this now involves",
  Deadline: "to make sure we can deliver the quality this deserves",
  Contract: "so the terms reflect what we discussed",
  Refund: "given the issues we ran into",
  "Payment Terms": "to better match our cash flow needs",
};

// Builds a structured negotiation email from the chosen type, current
// offer, target, and optional reason — using type-specific phrasing so
// a salary negotiation doesn't read like a refund request.
function buildNegotiation({ type, current, target, reason }) {
  const meta = NEGOTIATION_TYPES.find((t) => t.label === type) || NEGOTIATION_TYPES[0];
  const reasonText = reason.trim() || REASON_HINTS[type] || "based on the details we discussed";

  const opener = `Thank you for sharing the details on the ${meta.noun}. I've had a chance to review everything, and I wanted to follow up with a few thoughts.`;

  let middle;
  if (current.trim() && target.trim()) {
    middle = `The current ${meta.noun} on the table is ${current.trim()}, and I was hoping we could land closer to ${target.trim()}, ${reasonText}.`;
  } else if (target.trim()) {
    middle = `I was hoping we could work toward ${target.trim()} for the ${meta.noun}, ${reasonText}.`;
  } else {
    middle = `I'd like to revisit the ${meta.noun} ${reasonText}.`;
  }

  const closer = `I'm confident we can find something that works well for both of us — happy to hop on a call if that's easier to talk through.`;

  const parts = [
    "Hi,",
    "",
    opener,
    "",
    middle,
    "",
    closer,
    "",
    "Best regards,",
    "[Your name]",
  ];

  return parts.join("\n");
}

export default function NegotiationAssistantClient() {
  const [type, setType] = useState("Salary");
  const [current, setCurrent] = useState("");
  const [target, setTarget] = useState("");
  const [reason, setReason] = useState("");
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e) => {
    e.preventDefault();
    if (generating) return;
    setGenerating(true);
    setCopied(false);
    window.setTimeout(() => {
      setResult(buildNegotiation({ type, current, target, reason }));
      setGenerating(false);
    }, 650);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access denied — no-op.
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Negotiation Assistant</h1>
          <p className={styles.subtitle}>
            For freelancers, salespeople, recruiters, and business owners — pick what you&rsquo;re
            negotiating and we&rsquo;ll help you draft a professional response.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <form className={styles.form} onSubmit={handleGenerate}>
            <div className={styles.field}>
              <span className={styles.label}>Negotiation Type</span>
              <div className={styles.chipRow}>
                {NEGOTIATION_TYPES.map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    className={`${styles.chip} ${type === t.label ? styles.chipActive : ""}`}
                    onClick={() => setType(t.label)}
                    aria-pressed={type === t.label}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.twoCol}>
              <div className={styles.field}>
                <label htmlFor="current" className={styles.label}>
                  Current Offer <span className={styles.optional}>(optional)</span>
                </label>
                <input
                  id="current"
                  type="text"
                  className={styles.input}
                  placeholder="e.g. $800, or 2 weeks"
                  value={current}
                  onChange={(e) => setCurrent(e.target.value)}
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="target" className={styles.label}>
                  Target <span className={styles.optional}>(optional)</span>
                </label>
                <input
                  id="target"
                  type="text"
                  className={styles.input}
                  placeholder="e.g. $1,200, or 4 weeks"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                />
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="reason" className={styles.label}>
                Reasoning <span className={styles.optional}>(optional)</span>
              </label>
              <textarea
                id="reason"
                className={styles.textarea}
                rows={3}
                placeholder="e.g. based on the added scope we discussed on the call"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>

            <div className={styles.actions}>
              <Button type="submit" variant="primary" icon="handshake" disabled={generating} fullWidthOnMobile>
                {generating ? "Drafting..." : "Draft Negotiation Email"}
              </Button>
            </div>
          </form>
        </AnimateIn>

        {result && (
          <AnimateIn direction="up" className={styles.resultCard}>
            <div className={styles.resultHeader}>
              <span className={`material-symbols-outlined ${styles.resultIcon}`} aria-hidden="true">
                handshake
              </span>
              <div>
                <p className={styles.resultLabel}>Negotiation Draft</p>
                <p className={styles.resultSubject}>{type}</p>
              </div>
            </div>

            <pre className={styles.resultBody}>{result}</pre>

            <div className={styles.resultActions}>
              <button type="button" className={styles.copyButton} onClick={handleCopy}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  {copied ? "check" : "content_copy"}
                </span>
                {copied ? "Copied" : "Copy"}
              </button>
              <Button variant="ghost" icon="refresh" onClick={handleGenerate}>
                Regenerate
              </Button>
            </div>
          </AnimateIn>
        )}
      </div>
    </div>
  );
}
