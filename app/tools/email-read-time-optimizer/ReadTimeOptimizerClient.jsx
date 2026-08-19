"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const EXAMPLE_EMAIL = `Hi everyone,

I just wanted to take a moment to reach out and let you know that, as we have been discussing over the past few weeks in our various meetings and check-ins, the project timeline is something that we really need to revisit and take a closer look at, given everything that has come up recently.

In light of the fact that the vendor has informed us of a delay, and taking into consideration the various dependencies that exist between our team and theirs, I think it would be a good idea for us to go ahead and reconvene at some point in the near future to talk through the various options that are available to us at this time.

Please let me know if you have any thoughts or feedback on this, and thank you so much in advance for taking the time to read through this message.

Best,
Casey`;

const AVG_WPM = 200;

const FILLER_PATTERNS = [
  [/\bi just wanted to (take a moment to )?(reach out and )?let you know that\b,?\s*/gi, ""],
  [/\bas we have been discussing\b[^,]*,\s*/gi, ""],
  [/\bin light of the fact that\b/gi, "since"],
  [/\btaking into consideration\b/gi, "given"],
  [/\bgiven everything that has come up recently\b,?\s*/gi, ""],
  [/\bi think it would be a good idea for us to\b/gi, "let's"],
  [/\bgo ahead and\b\s*/gi, ""],
  [/\bat some point in the near future\b/gi, "soon"],
  [/\bat this time\b/gi, ""],
  [/\bvarious\b\s*/gi, ""],
  [/\bthat exist between\b/gi, "between"],
  [/\bplease let me know if you have any thoughts or feedback on this\b/gi, "let me know your thoughts"],
  [/\bthank you so much in advance for taking the time to read through this message\b/gi, "thanks for reading"],
  [/\bin order to\b/gi, "to"],
  [/\bdue to the fact that\b/gi, "because"],
  [/\bat this point in time\b/gi, "now"],
  [/\bfor the purpose of\b/gi, "for"],
  [/\bwith regard to\b|\bwith regards to\b/gi, "about"],
];

function countWords(text) {
  return (text.trim().match(/\S+/g) || []).length;
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = Math.round(seconds % 60);
  if (m === 0) return `${s} sec`;
  return `${m} min ${s.toString().padStart(2, "0")} sec`;
}

// Estimates reading time from word count at an average adult reading
// speed, then produces a trimmed version by stripping common filler
// phrases and hedge language, and reports the resulting % reduction.
function optimizeReadTime(text) {
  const wordCount = countWords(text);
  const seconds = (wordCount / AVG_WPM) * 60;

  let trimmed = text;
  FILLER_PATTERNS.forEach(([pattern, replacement]) => {
    trimmed = trimmed.replace(pattern, replacement);
  });
  trimmed = trimmed
    .split("\n")
    .map((line) => line.replace(/[ \t]{2,}/g, " ").replace(/\s+([,.])/g, "$1").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n");

  const trimmedWordCount = countWords(trimmed);
  const trimmedSeconds = (trimmedWordCount / AVG_WPM) * 60;
  const reduction = wordCount > 0 ? Math.round(((wordCount - trimmedWordCount) / wordCount) * 100) : 0;

  return {
    wordCount,
    seconds,
    trimmed,
    trimmedWordCount,
    trimmedSeconds,
    reduction: Math.max(reduction, 0),
  };
}

export default function ReadTimeOptimizerClient() {
  const [emailText, setEmailText] = useState("");
  const [optimizing, setOptimizing] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleOptimize = () => {
    if (!emailText.trim() || optimizing) return;
    setOptimizing(true);
    setCopied(false);
    window.setTimeout(() => {
      setResult(optimizeReadTime(emailText));
      setOptimizing(false);
    }, 650);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setResult(null);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.trimmed.trim());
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
          <h1 className={styles.title}>Read-Time Optimizer</h1>
          <p className={styles.subtitle}>
            Paste your email to see its estimated reading time, then get a trimmed version that
            keeps the important information — especially useful before sending to busy readers.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={emailText}
              onChange={setEmailText}
              placeholder="Paste the email you want to check reading time for..."
            />

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon="schedule"
                  onClick={handleOptimize}
                  disabled={!emailText.trim() || optimizing}
                  fullWidthOnMobile
                >
                  {optimizing ? "Analyzing..." : "Check Reading Time"}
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
                  schedule
                </span>
                <div>
                  <p className={styles.resultLabel}>Estimated Reading Time</p>
                  <p className={styles.resultSubject}>{formatTime(result.seconds)}</p>
                </div>
              </div>

              <div className={styles.metricRow}>
                <div className={styles.metricTile}>
                  <div className={styles.metricValue}>{result.wordCount}</div>
                  <div className={styles.metricLabel}>Words (original)</div>
                </div>
                <div className={styles.metricTile}>
                  <div className={styles.metricValue}>{result.reduction}%</div>
                  <div className={styles.metricLabel}>Possible reduction</div>
                  <div className={styles.meterTrack}>
                    <div className={styles.meterFill} style={{ width: `${Math.min(result.reduction, 100)}%` }} />
                  </div>
                </div>
              </div>

              <p className={styles.item}>
                You can reduce this email by {result.reduction}% (down to about{" "}
                {formatTime(result.trimmedSeconds)}) without losing important information.
              </p>
            </AnimateIn>

            <AnimateIn direction="up" delay={80} className={styles.resultCard}>
              <div className={styles.resultHeader}>
                <span className={`material-symbols-outlined ${styles.resultIcon}`} aria-hidden="true">
                  content_cut
                </span>
                <div>
                  <p className={styles.resultLabel}>Trimmed Version</p>
                  <p className={styles.resultSubject}>{result.trimmedWordCount} words</p>
                </div>
              </div>
              <pre className={styles.resultBody}>{result.trimmed.trim()}</pre>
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
