"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const EXAMPLE_EMAIL = `Hi team,

Can you confirm the meeting time for Thursday? Also, have you reviewed the proposal I sent over last week?

And can you send the updated invoice when you get a chance? One more thing — do we have a final headcount for the offsite?

Thanks,
Riley`;

function toTitleCase(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Splits the email into sentences, keeps any that end in "?" or start
// with a question word/auxiliary verb, then turns each into a short
// imperative action item ("Confirm the meeting time").
function extractQuestions(text) {
  const sentences = text
    .replace(/\r/g, "")
    .split(/\n+/)
    .flatMap((line) => line.split(/(?<=[.!?])\s+/))
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  const questions = sentences.filter(
    (s) =>
      s.endsWith("?") ||
      /^(can|could|would|will|do|does|did|is|are|have|has|should|why|what|when|where|who|how)\b/i.test(s)
  );

  const actions = questions.map((q) => {
    let action = q.replace(/[?.!]+$/, "").trim();
    action = action.replace(/^(also,?\s*)/i, "");
    action = action.replace(/^(can you|could you|would you|will you)\s+/i, "");
    action = action.replace(/^(do you|does|did you)\s+/i, "");
    action = action.replace(/^please\s+/i, "");
    return toTitleCase(action);
  });

  return [...new Set(actions)];
}

export default function QuestionExtractorClient() {
  const [emailText, setEmailText] = useState("");
  const [extracting, setExtracting] = useState(false);
  const [questions, setQuestions] = useState(null);

  const handleExtract = () => {
    if (!emailText.trim() || extracting) return;
    setExtracting(true);
    window.setTimeout(() => {
      setQuestions(extractQuestions(emailText));
      setExtracting(false);
    }, 550);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setQuestions(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Email Question Extractor</h1>
          <p className={styles.subtitle}>
            Paste a long email and we&rsquo;ll pull out every question buried inside it, so
            nothing gets missed in your reply.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={emailText}
              onChange={setEmailText}
              placeholder="Paste the email you want to pull questions from..."
            />

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon="quiz"
                  onClick={handleExtract}
                  disabled={!emailText.trim() || extracting}
                  fullWidthOnMobile
                >
                  {extracting ? "Extracting..." : "Extract Questions"}
                </Button>
                <Button variant="secondary" icon="draft" onClick={handleUseExample} fullWidthOnMobile>
                  Try an Example
                </Button>
              </div>
            </div>
          </div>
        </AnimateIn>

        {questions && (
          <AnimateIn direction="up" className={styles.resultsSingleCol}>
            <div className={styles.resultSection}>
              <h2 className={styles.sectionTitle}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  quiz
                </span>
                Questions You Need to Answer
                <span className={styles.sectionCount}>{questions.length}</span>
              </h2>
              {questions.length > 0 ? (
                <ul className={styles.itemList}>
                  {questions.map((q, i) => (
                    <li key={i} className={styles.item}>
                      {q}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.emptyState}>No direct questions detected in this email.</p>
              )}
            </div>
          </AnimateIn>
        )}
      </div>
    </div>
  );
}
