"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import { setPendingDraft } from "@/lib/drafts";
import styles from "./email-generation.module.css";

const TONES = ["Professional", "Friendly", "Formal", "Persuasive", "Casual"];

const OPENERS = {
  Professional: "I hope you're doing well.",
  Friendly: "Hope you've been having a good week!",
  Formal: "I trust this message finds you well.",
  Persuasive: "I'll keep this short, because I think it's worth your time.",
  Casual: "Hope things are going well on your end!",
};

const SIGNOFFS = {
  Professional: "Best regards,",
  Friendly: "Talk soon,",
  Formal: "Sincerely,",
  Persuasive: "Looking forward to your thoughts,",
  Casual: "Cheers,",
};

// Builds a plausible draft from the form inputs. This is a client-side
// template stand-in for the real generation API — the same pattern the
// rest of the site uses for its "AI" screens (see /analysis, /suggestions).
function buildEmail({ recipient, purpose, keyPoints, tone }) {
  const who = recipient.trim() || "there";
  const greeting = `Hi ${who},`;
  const opener = OPENERS[tone] || OPENERS.Professional;

  const points = keyPoints
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  const body =
    points.length > 0
      ? points.map((point) => `• ${point}`).join("\n")
      : "";

  const purposeLine = purpose.trim()
    ? `I'm reaching out about ${purpose.trim().replace(/\.$/, "")}.`
    : "I wanted to reach out about something I think is worth a quick conversation.";

  const closingLine =
    tone === "Persuasive"
      ? "Would you be open to a quick call this week to talk it through?"
      : "Let me know if you have any questions, or if there's a better time to connect.";

  const subject = purpose.trim()
    ? `${purpose.trim().replace(/\.$/, "")}`.replace(/^\w/, (c) => c.toUpperCase())
    : "Quick note";

  const parts = [greeting, "", opener, purposeLine];
  if (body) parts.push("", body);
  parts.push("", closingLine, "", SIGNOFFS[tone] || SIGNOFFS.Professional, "[Your name]");

  return { subject, body: parts.join("\n") };
}

export default function EmailGenerationClient() {
  const [recipient, setRecipient] = useState("");
  const [purpose, setPurpose] = useState("");
  const [keyPoints, setKeyPoints] = useState("");
  const [tone, setTone] = useState("Professional");
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const canGenerate = purpose.trim().length > 0 && !generating;

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!canGenerate) return;
    setGenerating(true);
    setCopied(false);
    // Small delay so the action reads as "generating" rather than instant —
    // matches the feel of the Analyze flow elsewhere on the site.
    window.setTimeout(() => {
      setResult(buildEmail({ recipient, purpose, keyPoints, tone }));
      setGenerating(false);
    }, 700);
  };

  const handleCopy = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(`Subject: ${result.subject}\n\n${result.body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access denied — no-op, the text is still visible to copy manually.
    }
  };

  const handleSendToHumanizer = () => {
    if (!result) return;
    setPendingDraft(result.body);
    router.push("/tools/email-humanization");
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Email Generation</h1>
          <p className={styles.subtitle}>
            Give us a bit of context and we&rsquo;ll draft a ready-to-edit email — no blank page.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <form className={styles.form} onSubmit={handleGenerate}>
            <div className={styles.field}>
              <label htmlFor="recipient" className={styles.label}>
                Who is this email for? <span className={styles.optional}>(optional)</span>
              </label>
              <input
                id="recipient"
                type="text"
                className={styles.input}
                placeholder="e.g. Jordan, or a name/company"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="purpose" className={styles.label}>
                What&rsquo;s this email for?
              </label>
              <input
                id="purpose"
                type="text"
                className={styles.input}
                placeholder="e.g. following up after our call last week"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                required
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="keyPoints" className={styles.label}>
                Key points to include <span className={styles.optional}>(optional, one per line)</span>
              </label>
              <textarea
                id="keyPoints"
                className={styles.textarea}
                rows={5}
                placeholder={"e.g.\nProposed a Thursday 2pm call\nAttached the updated proposal\nNeed a decision by Friday"}
                value={keyPoints}
                onChange={(e) => setKeyPoints(e.target.value)}
              />
            </div>

            <div className={styles.field}>
              <span className={styles.label}>Tone</span>
              <div className={styles.toneRow}>
                {TONES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`${styles.toneChip} ${tone === t ? styles.toneChipActive : ""}`}
                    onClick={() => setTone(t)}
                    aria-pressed={tone === t}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.actions}>
              <Button
                type="submit"
                variant="primary"
                icon="auto_awesome"
                disabled={!canGenerate}
                fullWidthOnMobile
              >
                {generating ? "Generating..." : "Generate Email"}
              </Button>
            </div>
          </form>
        </AnimateIn>

        {result && (
          <AnimateIn direction="up" className={styles.resultCard}>
            <div className={styles.resultHeader}>
              <span className={`material-symbols-outlined ${styles.resultIcon}`} aria-hidden="true">
                mail
              </span>
              <div>
                <p className={styles.resultLabel}>Generated Email</p>
                <p className={styles.resultSubject}>Subject: {result.subject}</p>
              </div>
            </div>

            <pre className={styles.resultBody}>{result.body}</pre>

            <div className={styles.resultActions}>
              <button type="button" className={styles.copyButton} onClick={handleCopy}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  {copied ? "check" : "content_copy"}
                </span>
                {copied ? "Copied" : "Copy"}
              </button>
              <Button variant="secondary" icon="auto_fix_high" onClick={handleSendToHumanizer}>
                Refine in Humanizer
              </Button>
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
