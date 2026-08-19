"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const EXAMPLE_EMAIL = `Hi everyone,

I wanted to set up some time to go over the project requirements before we finalize the scope. There are a few open questions about timelines and budget that I think we should discuss as a group.

Let me know what works for your schedules this week.

Thanks,
Sam`;

const STOP_START_RE =
  /^(i|we|you|they|he|she|it|this|that|there|just|so|and|but|hi|hello|hey|thanks|please|wanted to|want to|i'm|i am|i wanted|i'd like to|i would like to)\s+/i;

const STOP_WORDS = new Set([
  "the", "a", "an", "of", "to", "for", "in", "on", "at", "and", "or", "with", "about",
  "regarding", "our", "your", "my", "we", "i", "is", "are", "was", "were", "be", "as",
]);

function toTitleCase(str) {
  return str.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
}

// Pulls a short topic phrase out of the email — takes the most
// content-rich sentence, strips filler openers, and keeps the first
// handful of meaningful words as the subject "core".
function extractTopic(text) {
  const sentences = text
    .replace(/\r/g, "")
    .split(/\n+/)
    .flatMap((line) => line.split(/(?<=[.!?])\s+/))
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => s.length > 8 && !/^(hi|hello|hey|thanks|thank you|best|regards|cheers)[,!.]?$/i.test(s));

  if (sentences.length === 0) return "Quick Update";

  const best = sentences.sort((a, b) => b.length - a.length)[0];
  let cleaned = best
    .replace(STOP_START_RE, "")
    .replace(/[.!?]+$/, "")
    .split(/,|\bbefore\b|\bso that\b|\bbecause\b/i)[0]
    .trim();

  const words = cleaned
    .split(/\s+/)
    .filter((w) => !STOP_WORDS.has(w.toLowerCase()) || cleaned.split(/\s+/).length < 4);

  const topic = words.slice(0, 6).join(" ");
  return toTitleCase(topic || "Quick Update");
}

function buildSubjects(topic) {
  return [
    `${topic} — Next Steps`,
    `Discussion on ${topic}`,
    `${topic} Follow-Up`,
    `Action Items for ${topic}`,
    `Quick Update: ${topic}`,
    `Re: ${topic}`,
  ];
}

export default function EmailSubjectGeneratorClient() {
  const [emailText, setEmailText] = useState("");
  const [generating, setGenerating] = useState(false);
  const [subjects, setSubjects] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleGenerate = () => {
    if (!emailText.trim() || generating) return;
    setGenerating(true);
    setCopiedIndex(null);
    window.setTimeout(() => {
      const topic = extractTopic(emailText);
      setSubjects(buildSubjects(topic));
      setGenerating(false);
    }, 600);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setSubjects(null);
  };

  const handleCopy = async (subject, index) => {
    try {
      await navigator.clipboard.writeText(subject);
      setCopiedIndex(index);
      window.setTimeout(() => setCopiedIndex((cur) => (cur === index ? null : cur)), 2000);
    } catch {
      // Clipboard access denied — no-op.
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Email Subject Generator</h1>
          <p className={styles.subtitle}>
            Paste your email body and get several strong subject line options to pick from —
            no more staring at a blank subject field.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={emailText}
              onChange={setEmailText}
              placeholder="Paste your email body here..."
            />

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon="title"
                  onClick={handleGenerate}
                  disabled={!emailText.trim() || generating}
                  fullWidthOnMobile
                >
                  {generating ? "Generating..." : "Generate Subject Lines"}
                </Button>
                <Button variant="secondary" icon="draft" onClick={handleUseExample} fullWidthOnMobile>
                  Try an Example
                </Button>
              </div>
            </div>
          </div>
        </AnimateIn>

        {subjects && (
          <AnimateIn direction="up" className={styles.resultsSingleCol}>
            <div className={styles.resultSection}>
              <h2 className={styles.sectionTitle}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  title
                </span>
                Subject Line Options
                <span className={styles.sectionCount}>{subjects.length}</span>
              </h2>
              <ul className={styles.itemList}>
                {subjects.map((subject, i) => (
                  <li key={i} className={`${styles.item} ${styles.itemRow}`}>
                    <span>{subject}</span>
                    <button
                      type="button"
                      className={styles.copyButton}
                      onClick={() => handleCopy(subject, i)}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        {copiedIndex === i ? "check" : "content_copy"}
                      </span>
                      {copiedIndex === i ? "Copied" : "Copy"}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </AnimateIn>
        )}
      </div>
    </div>
  );
}
