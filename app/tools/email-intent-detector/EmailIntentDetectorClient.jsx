"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const EXAMPLE_EMAIL = `Hi Morgan,

Could you please review and approve the attached proposal? Before you sign off, I also wanted to clarify the pricing — the quote includes the extended support tier, which adds about 15% to the total.

This is fairly time-sensitive since we need to submit the paperwork to finance. Could you get back to us by August 15?

Thanks,
Dana`;

const DATE_RE =
  /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(st|nd|rd|th)?\b|\b\d{1,2}\/\d{1,2}(\/\d{2,4})?\b|\btomorrow\b|\bend of (the )?(day|week|month)\b|\bby (eod|cob)\b|\b(mon|tues|wednes|thurs|fri|satur|sun)day\b/i;

const URGENCY_HIGH_RE = /\basap\b|\burgent\b|\bimmediately\b|\btime-sensitive\b|\btime sensitive\b|\bcritical\b|\bright away\b/i;
const URGENCY_MED_RE = /\bsoon\b|\bthis week\b|\bby (tomorrow|friday|monday|tuesday|wednesday|thursday)\b|\bpriority\b/i;

const INTENT_CATEGORIES = [
  { label: "Request for approval", regex: /\bapprove\b|\bsign off\b|\bapproval\b|\bauthorize\b/i },
  { label: "Pricing clarification", regex: /\bpric(e|ing)\b|\bquote\b|\bcost\b|\bbudget\b|\binvoice\b/i },
  { label: "Meeting request", regex: /\bmeet(ing)?\b|\bcall\b|\bschedule a\b|\bavailable to talk\b/i },
  { label: "Status update request", regex: /\bstatus\b|\bupdate\b|\bprogress\b|\bwhere (are|is)\b/i },
  { label: "Feedback request", regex: /\bfeedback\b|\bthoughts\b|\breview\b|\byour input\b/i },
  { label: "Complaint / concern", regex: /\bissue\b|\bproblem\b|\bconcern\b|\bdisappointed\b|\bnot working\b/i },
  { label: "Introduction", regex: /\bintroduce\b|\bnice to meet\b|\breaching out\b|\bwanted to connect\b/i },
  { label: "Follow-up", regex: /\bfollow(ing)? up\b|\bcircling back\b|\bchecking in\b/i },
  { label: "Information request", regex: /\bcould you (please )?(send|share|provide)\b|\bcan you (send|share|provide)\b|\bneed (the|more) information\b/i },
];

function splitSentences(text) {
  return text
    .replace(/\r/g, "")
    .split(/\n+/)
    .flatMap((line) => line.split(/(?<=[.!?])\s+/))
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => s.length > 3);
}

// Scores each intent category by keyword hits in the email, ranks them,
// and separately derives urgency, expected action, and deadline via
// lightweight pattern matching.
function detectIntent(text) {
  const sentences = splitSentences(text);

  const scored = INTENT_CATEGORIES.map((cat) => ({
    label: cat.label,
    score: sentences.filter((s) => cat.regex.test(s)).length,
  })).filter((c) => c.score > 0);

  scored.sort((a, b) => b.score - a.score);

  const primary = scored[0]?.label || "General inquiry";
  const secondary = scored[1]?.label || null;

  const urgency = URGENCY_HIGH_RE.test(text) ? "High" : URGENCY_MED_RE.test(text) ? "Medium" : "Low";

  const actionSentence = sentences.find((s) => /\bcould you\b|\bcan you\b|\bplease\b|\bwould you\b/i.test(s));
  const expectedAction = actionSentence
    ? actionSentence.replace(/^(could you|can you|would you)\s*/i, "").replace(/[.?!]+$/, "").trim()
    : "No explicit action requested";

  const deadlineMatch = text.match(DATE_RE);
  const deadline = deadlineMatch ? deadlineMatch[0].replace(/^\w/, (c) => c.toUpperCase()) : "No deadline mentioned";

  return { primary, secondary, urgency, expectedAction, deadline };
}

const URGENCY_CLASS = { High: "badgeHigh", Medium: "badgeMedium", Low: "badgeLow" };

export default function EmailIntentDetectorClient() {
  const [emailText, setEmailText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = () => {
    if (!emailText.trim() || analyzing) return;
    setAnalyzing(true);
    window.setTimeout(() => {
      setResult(detectIntent(emailText));
      setAnalyzing(false);
    }, 650);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setResult(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Email Intent Detector</h1>
          <p className={styles.subtitle}>
            Paste an email and we&rsquo;ll surface the primary intent, urgency, expected action,
            and any deadline — not just a summary.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={emailText}
              onChange={setEmailText}
              placeholder="Paste the email you want to understand..."
            />

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon="psychology"
                  onClick={handleAnalyze}
                  disabled={!emailText.trim() || analyzing}
                  fullWidthOnMobile
                >
                  {analyzing ? "Analyzing..." : "Detect Intent"}
                </Button>
                <Button variant="secondary" icon="draft" onClick={handleUseExample} fullWidthOnMobile>
                  Try an Example
                </Button>
              </div>
            </div>
          </div>
        </AnimateIn>

        {result && (
          <AnimateIn direction="up" className={styles.resultCard}>
            <div className={styles.resultHeader}>
              <span className={`material-symbols-outlined ${styles.resultIcon}`} aria-hidden="true">
                psychology
              </span>
              <div>
                <p className={styles.resultLabel}>Intent Analysis</p>
                <p className={styles.resultSubject}>{result.primary}</p>
              </div>
              <span className={`${styles.badge} ${styles[URGENCY_CLASS[result.urgency]]} ${styles.resultHeaderBadge}`}>
                {result.urgency} Urgency
              </span>
            </div>

            <div className={styles.factGrid}>
              <div className={styles.factRow}>
                <div className={styles.factLabel}>Primary Intent</div>
                <div className={styles.factValue}>{result.primary}</div>
              </div>
              <div className={styles.factRow}>
                <div className={styles.factLabel}>Secondary Intent</div>
                <div className={styles.factValue}>{result.secondary || "None detected"}</div>
              </div>
              <div className={styles.factRow}>
                <div className={styles.factLabel}>Expected Action</div>
                <div className={styles.factValue}>{result.expectedAction}</div>
              </div>
              <div className={styles.factRow}>
                <div className={styles.factLabel}>Deadline</div>
                <div className={styles.factValue}>{result.deadline}</div>
              </div>
            </div>
          </AnimateIn>
        )}
      </div>
    </div>
  );
}
