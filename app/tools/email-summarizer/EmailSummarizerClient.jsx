"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const EXAMPLE_EMAIL = `Hi team,

Following up on the migration project. We finished the data audit last week and found three tables that still need to be mapped before we can move forward.

Could you send over the final data mapping doc by end of day Thursday? I also need to review the rollback plan before we sign off, since the client call is scheduled for Monday at 10am.

On the budget side, the vendor came back with a quote of $18,400 for the extended support package, which is about 12% higher than what we planned for. We should decide by Friday whether to accept it or look for an alternative.

One more thing: please make sure the release notes are finalized by 3/15 so legal has time to review before the announcement goes out.

Thanks,
Priya`;

const IMPORTANT_RE =
  /\b\d{1,2}\/\d{1,2}(\/\d{2,4})?\b|\$\d[\d,]*(\.\d+)?\b|\d+%|\bby (eod|cob|friday|monday|tuesday|wednesday|thursday|saturday|sunday)\b|\bdeadline\b|\bdue\b|\btomorrow\b|\btoday\b|\b\d{1,2}(:\d{2})?\s?(am|pm)\b/i;

const KEYWORD_RE =
  /\bneed to\b|\bneeds? to\b|\bmust\b|\bshould\b|\bmake sure\b|\bfollow up\b|\bcould you\b|\bcan you\b|\bplease\b|\bimportant\b|\bdecide\b|\breview\b|\bapprove\b|\bconfirm\b/i;

function splitSentences(text) {
  return text
    .replace(/\r/g, "")
    .split(/\n+/)
    .flatMap((line) => line.split(/(?<=[.!?])\s+/))
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => s.length > 3 && !/^(hi|hello|hey|thanks|thank you|best|regards|cheers)[,!.]?$/i.test(s));
}

// Purely client-side heuristic summarizer — scores each sentence by
// keyword density and position, then keeps the top few for the summary
// while separately bucketing anything that looks like a hard fact.
function summarizeEmail(text) {
  const sentences = splitSentences(text);
  if (sentences.length === 0) {
    return { summary: [], mainPoints: [], importantInfo: [] };
  }

  const scored = sentences.map((sentence, index) => {
    let score = 0;
    if (KEYWORD_RE.test(sentence)) score += 2;
    if (IMPORTANT_RE.test(sentence)) score += 2;
    if (index === 0) score += 1;
    score += Math.min(sentence.length / 60, 1.5);
    return { sentence, score, index };
  });

  const ranked = [...scored].sort((a, b) => b.score - a.score);
  const summaryCount = Math.min(5, Math.max(2, Math.round(sentences.length / 3)));
  const summary = ranked
    .slice(0, summaryCount)
    .sort((a, b) => a.index - b.index)
    .map((s) => s.sentence);

  const mainPoints = ranked
    .filter((s) => KEYWORD_RE.test(s.sentence))
    .slice(0, 5)
    .sort((a, b) => a.index - b.index)
    .map((s) => s.sentence);

  const importantInfo = sentences.filter((s) => IMPORTANT_RE.test(s)).slice(0, 5);

  return {
    summary: [...new Set(summary)],
    mainPoints: [...new Set(mainPoints)],
    importantInfo: [...new Set(importantInfo)],
  };
}

export default function EmailSummarizerClient() {
  const [emailText, setEmailText] = useState("");
  const [summarizing, setSummarizing] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSummarize = () => {
    if (!emailText.trim() || summarizing) return;
    setSummarizing(true);
    setCopied(false);
    window.setTimeout(() => {
      setResult(summarizeEmail(emailText));
      setSummarizing(false);
    }, 650);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setResult(null);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summary.join(" "));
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
          <h1 className={styles.title}>Email Summarizer</h1>
          <p className={styles.subtitle}>
            Paste a long email or thread and get a short summary with the main points and
            important information — no re-reading required.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={emailText}
              onChange={setEmailText}
              placeholder="Paste the email or thread you want summarized..."
            />

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon="summarize"
                  onClick={handleSummarize}
                  disabled={!emailText.trim() || summarizing}
                  fullWidthOnMobile
                >
                  {summarizing ? "Summarizing..." : "Summarize Email"}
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
            <AnimateIn direction="up" className={styles.resultCard}>
              <div className={styles.resultHeader}>
                <span className={`material-symbols-outlined ${styles.resultIcon}`} aria-hidden="true">
                  summarize
                </span>
                <div>
                  <p className={styles.resultLabel}>Summary</p>
                  <p className={styles.resultSubject}>{result.summary.length}-line recap</p>
                </div>
              </div>

              {result.summary.length > 0 ? (
                <pre className={styles.resultBody}>{result.summary.join("\n\n")}</pre>
              ) : (
                <p className={styles.emptyState}>Couldn&rsquo;t find enough content to summarize.</p>
              )}

              <div className={styles.resultActions}>
                <button type="button" className={styles.copyButton} onClick={handleCopy}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {copied ? "check" : "content_copy"}
                  </span>
                  {copied ? "Copied" : "Copy Summary"}
                </button>
              </div>
            </AnimateIn>

            <div className={styles.results}>
              <AnimateIn direction="up" delay={80} className={styles.resultSection}>
                <h2 className={styles.sectionTitle}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    lightbulb
                  </span>
                  Main Points
                  <span className={styles.sectionCount}>{result.mainPoints.length}</span>
                </h2>
                {result.mainPoints.length > 0 ? (
                  <ul className={styles.itemList}>
                    {result.mainPoints.map((item, i) => (
                      <li key={i} className={styles.item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.emptyState}>No standout main points found.</p>
                )}
              </AnimateIn>

              <AnimateIn direction="up" delay={160} className={styles.resultSection}>
                <h2 className={styles.sectionTitle}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    priority_high
                  </span>
                  Important Information
                  <span className={styles.sectionCount}>{result.importantInfo.length}</span>
                </h2>
                {result.importantInfo.length > 0 ? (
                  <ul className={styles.itemList}>
                    {result.importantInfo.map((item, i) => (
                      <li key={i} className={styles.item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className={styles.emptyState}>No dates, figures, or deadlines detected.</p>
                )}
              </AnimateIn>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
