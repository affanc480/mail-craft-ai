"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const EXAMPLE_EMAIL = `Hi Alex,

We guarantee that the issue will be completely resolved by tomorrow. I promise this will never happen again, and we'll ensure 100% uptime going forward.

We are also fully liable for any losses this caused and will definitely cover the costs.

Let me know if you have questions.

Best,
Jordan`;

const RISK_PATTERNS = [
  {
    id: "guarantee",
    regex: /\bguarantees?\b/gi,
    severity: "high",
    reason: 'The word "guarantee" creates a strong, binding commitment.',
    replacement: "expect",
  },
  {
    id: "promise",
    regex: /\bpromise[sd]?\b/gi,
    severity: "high",
    reason: 'A "promise" is hard to walk back if circumstances change.',
    replacement: "aim",
  },
  {
    id: "liable",
    regex: /\b(fully liable|legally liable|liable for)\b/gi,
    severity: "high",
    reason: "Accepting liability in writing can have legal consequences.",
    replacement: "happy to discuss",
  },
  {
    id: "absolutely",
    regex: /\babsolutely\b/gi,
    severity: "medium",
    reason: "Absolute language leaves no room if plans change.",
    replacement: "very likely",
  },
  {
    id: "definitely",
    regex: /\bdefinitely\b/gi,
    severity: "medium",
    reason: "Overly definite phrasing can be read as a firm commitment.",
    replacement: "likely",
  },
  {
    id: "always",
    regex: /\balways\b/gi,
    severity: "medium",
    reason: '"Always" is an absolute claim that\'s easy to accidentally break.',
    replacement: "typically",
  },
  {
    id: "never",
    regex: /\bnever\b/gi,
    severity: "medium",
    reason: '"Never" is an absolute claim that\'s easy to accidentally break.',
    replacement: "rarely",
  },
  {
    id: "100percent",
    regex: /\b100%\b/gi,
    severity: "medium",
    reason: "100% claims are difficult to actually stand behind.",
    replacement: "very high",
  },
  {
    id: "ensure",
    regex: /\bensure\b/gi,
    severity: "low",
    reason: '"Ensure" implies a guaranteed outcome rather than a best effort.',
    replacement: "aim to",
  },
  {
    id: "immediately",
    regex: /\bimmediately\b/gi,
    severity: "low",
    reason: "Sets an expectation of instant action that may not be realistic.",
    replacement: "as soon as possible",
  },
];

function findSentence(text, index) {
  const before = text.slice(0, index);
  const after = text.slice(index);
  const start = Math.max(before.lastIndexOf("."), before.lastIndexOf("\n"), before.lastIndexOf("!"), before.lastIndexOf("?"));
  const relativeEnd = after.search(/[.!?\n]/);
  const end = relativeEnd === -1 ? text.length : index + relativeEnd + 1;
  return text.slice(start + 1, end).trim();
}

// Scans the email for known risky phrasing patterns and, for each hit,
// surfaces the sentence it appeared in, why it's risky, and a softer
// suggested rewrite of that sentence.
function detectRisks(text) {
  const findings = [];
  const seen = new Set();

  RISK_PATTERNS.forEach((pattern) => {
    let match;
    const re = new RegExp(pattern.regex);
    while ((match = re.exec(text)) !== null) {
      const sentence = findSentence(text, match.index);
      const key = `${pattern.id}:${sentence}`;
      if (seen.has(key) || !sentence) continue;
      seen.add(key);

      const suggested = sentence.replace(new RegExp(pattern.regex), pattern.replacement);

      findings.push({
        id: key,
        phrase: match[0],
        severity: pattern.severity,
        reason: pattern.reason,
        sentence,
        suggested,
      });
      if (findings.length > 12) break;
    }
  });

  return findings;
}

const SEVERITY_LABEL = { high: "High Risk", medium: "Medium Risk", low: "Low Risk" };
const SEVERITY_CLASS = { high: "badgeHigh", medium: "badgeMedium", low: "badgeLow" };

export default function EmailRiskDetectorClient() {
  const [emailText, setEmailText] = useState("");
  const [scanning, setScanning] = useState(false);
  const [findings, setFindings] = useState(null);

  const handleScan = () => {
    if (!emailText.trim() || scanning) return;
    setScanning(true);
    window.setTimeout(() => {
      setFindings(detectRisks(emailText));
      setScanning(false);
    }, 650);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setFindings(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Email Risk Detector</h1>
          <p className={styles.subtitle}>
            Paste your email and we&rsquo;ll flag guarantees, absolute claims, and other risky
            commitments before you hit send — with a safer suggested rewrite for each.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={emailText}
              onChange={setEmailText}
              placeholder="Paste the email you want to check for risky phrasing..."
            />

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon="gpp_maybe"
                  onClick={handleScan}
                  disabled={!emailText.trim() || scanning}
                  fullWidthOnMobile
                >
                  {scanning ? "Scanning..." : "Scan for Risk"}
                </Button>
                <Button variant="secondary" icon="draft" onClick={handleUseExample} fullWidthOnMobile>
                  Try an Example
                </Button>
              </div>
            </div>
          </div>
        </AnimateIn>

        {findings && (
          <div className={styles.resultsSingleCol}>
            {findings.length === 0 ? (
              <AnimateIn direction="up" className={styles.resultSection}>
                <h2 className={styles.sectionTitle}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    verified
                  </span>
                  No Risky Phrasing Found
                </h2>
                <p className={styles.emptyState}>
                  This email doesn&rsquo;t contain any commitments or absolute language we flag as risky.
                </p>
              </AnimateIn>
            ) : (
              findings.map((finding, index) => (
                <AnimateIn
                  key={finding.id}
                  direction="up"
                  delay={index * 70}
                  className={styles.resultSection}
                >
                  <h2 className={styles.sectionTitle}>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      gpp_maybe
                    </span>
                    Potential Risk
                    <span className={`${styles.badge} ${styles[SEVERITY_CLASS[finding.severity]]}`}>
                      {SEVERITY_LABEL[finding.severity]}
                    </span>
                  </h2>
                  <p className={styles.item}>
                    The phrase &ldquo;{finding.phrase}&rdquo; in &ldquo;{finding.sentence}&rdquo; — {finding.reason}
                  </p>
                  <div className={`${styles.factRow} ${styles.factRowSpaced}`}>
                    <div className={styles.factLabel}>Suggested</div>
                    <div className={styles.factValue}>{finding.suggested}</div>
                  </div>
                </AnimateIn>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
