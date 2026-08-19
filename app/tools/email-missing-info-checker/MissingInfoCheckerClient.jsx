"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const EXAMPLE_EMAIL = `Can you send me the project update?`;

const DATE_RE =
  /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(st|nd|rd|th)?\b|\b\d{1,2}\/\d{1,2}(\/\d{2,4})?\b|\btomorrow\b|\bend of (the )?(day|week|month)\b|\bby (eod|cob)\b|\b(mon|tues|wednes|thurs|fri|satur|sun)day\b/i;

const VAGUE_NOUN_RE = /\b(the|that|this)\s+(project|report|update|document|file|numbers|data|info|information|details)\b/i;
const NAMED_ENTITY_RE = /\b[A-Z][a-zA-Z0-9]*(\s[A-Z][a-zA-Z0-9]*)*\s+(project|report)\b/;
const SCOPE_WORDS_RE = /\bstatus\b|\bcompleted\b|\bpending\b|\bcurrent\b|\bincluding\b|\bspecifically\b/i;

// Runs a handful of clarity checks against a short request and, for
// each gap it finds, returns a plain-language description. Also builds
// an "improved version" by folding clarifying phrases into the original
// request.
function checkMissingInfo(text) {
  const missing = [];
  const trimmed = text.trim();

  const mentionsVagueProject = VAGUE_NOUN_RE.test(trimmed);
  const namesEntity = NAMED_ENTITY_RE.test(trimmed);
  if (mentionsVagueProject && !namesEntity) {
    missing.push("Which project, report, or document you mean");
  }

  if (!DATE_RE.test(trimmed) && !/\bnow\b|\basap\b|\burgent\b/i.test(trimmed)) {
    missing.push("When you need it by");
  }

  if (!SCOPE_WORDS_RE.test(trimmed)) {
    missing.push("What specifically you need (e.g. status, completed tasks, pending issues)");
  }

  if (mentionsVagueProject && !/\b(week|month|quarter|period|sprint|q[1-4])\b/i.test(trimmed)) {
    missing.push("Which reporting period this covers");
  }

  let improved = trimmed.replace(/[.?!]+$/, "");
  if (mentionsVagueProject && !namesEntity) {
    improved = improved.replace(VAGUE_NOUN_RE, "the latest update for the [project name] project");
  }
  if (!SCOPE_WORDS_RE.test(trimmed)) {
    improved += ", including the current status, completed tasks, and pending issues";
  }
  if (!DATE_RE.test(trimmed)) {
    improved += " by Friday";
  }
  improved += "?";
  improved = improved.replace(/^\w/, (c) => c.toUpperCase());

  return { missing, improved };
}

export default function MissingInfoCheckerClient() {
  const [emailText, setEmailText] = useState("");
  const [checking, setChecking] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCheck = () => {
    if (!emailText.trim() || checking) return;
    setChecking(true);
    setCopied(false);
    window.setTimeout(() => {
      setResult(checkMissingInfo(emailText));
      setChecking(false);
    }, 600);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setResult(null);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.improved);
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
          <h1 className={styles.title}>Missing Information Checker</h1>
          <p className={styles.subtitle}>
            Paste a request before you send it — we&rsquo;ll flag anything unclear or missing,
            and rewrite it so the recipient knows exactly what you need.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={emailText}
              onChange={setEmailText}
              placeholder="Paste the request you're about to send..."
            />

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon="fact_check"
                  onClick={handleCheck}
                  disabled={!emailText.trim() || checking}
                  fullWidthOnMobile
                >
                  {checking ? "Checking..." : "Check for Gaps"}
                </Button>
                <Button variant="secondary" icon="draft" onClick={handleUseExample} fullWidthOnMobile>
                  Try an Example
                </Button>
              </div>
            </div>
          </div>
        </AnimateIn>

        {result && (
          <>
            <AnimateIn direction="up" className={styles.resultsSingleCol}>
              <div className={styles.resultSection}>
                <h2 className={styles.sectionTitle}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {result.missing.length > 0 ? "fact_check" : "verified"}
                  </span>
                  {result.missing.length > 0 ? "Missing Information" : "Looks Clear"}
                  {result.missing.length > 0 && (
                    <span className={styles.sectionCount}>{result.missing.length}</span>
                  )}
                </h2>
                {result.missing.length > 0 ? (
                  <>
                    <p className={styles.item}>Your request may be unclear because you haven&rsquo;t specified:</p>
                    <ul className={styles.itemList}>
                      {result.missing.map((item, i) => (
                        <li key={i} className={styles.item}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className={styles.emptyState}>This request looks specific enough to act on as-is.</p>
                )}
              </div>
            </AnimateIn>

            <AnimateIn direction="up" delay={80} className={styles.resultCard}>
              <div className={styles.resultHeader}>
                <span className={`material-symbols-outlined ${styles.resultIcon}`} aria-hidden="true">
                  auto_fix_high
                </span>
                <div>
                  <p className={styles.resultLabel}>Improved Version</p>
                </div>
              </div>
              <pre className={styles.resultBody}>{result.improved}</pre>
              <div className={styles.resultActions}>
                <button type="button" className={styles.copyButton} onClick={handleCopy}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {copied ? "check" : "content_copy"}
                  </span>
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </AnimateIn>
          </>
        )}
      </div>
    </div>
  );
}
