"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import { setPendingDraft } from "@/lib/drafts";
import styles from "./email-reply.module.css";

const TONES = ["Professional", "Friendly", "Formal", "Concise", "Empathetic"];

const OPENERS = {
  Professional: "Thanks for reaching out.",
  Friendly: "Thanks so much for the email!",
  Formal: "Thank you for your message.",
  Concise: "Thanks for the note.",
  Empathetic: "Thank you for letting me know, and I appreciate you flagging this.",
};

const SIGNOFFS = {
  Professional: "Best regards,",
  Friendly: "Talk soon,",
  Formal: "Sincerely,",
  Concise: "Thanks,",
  Empathetic: "Best,",
};

// Reads a few signals out of the incoming email so the drafted reply
// actually responds to it, rather than being a generic template.
function analyzeIncoming(text) {
  return {
    hasQuestion: /\?/.test(text),
    hasMeeting: /\b(meeting|call|schedule|calendar|available|availability|sync)\b/i.test(text),
    hasRequest: /\b(please|could you|can you|would you|kindly|mind (sending|sharing))\b/i.test(text),
    hasDeadline: /\b(deadline|asap|urgent|by (eod|cob|end of day|friday|monday|tomorrow))\b/i.test(text),
  };
}

function buildReply({ incoming, points, tone }) {
  const signals = analyzeIncoming(incoming);
  const opener = OPENERS[tone] || OPENERS.Professional;

  const lines = ["Hi,", "", opener];

  if (signals.hasRequest) {
    lines.push("Happy to help with that.");
  }
  if (signals.hasMeeting) {
    lines.push(
      "I'm available to connect — let me know a time that works best on your end and I'll get it on the calendar."
    );
  }
  if (signals.hasQuestion) {
    lines.push("To answer your question: [add your answer here].");
  }
  if (signals.hasDeadline) {
    lines.push("Noted on the timeline — I'll make sure this is handled before the deadline.");
  }

  const customPoints = points
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (customPoints.length > 0) {
    lines.push("", ...customPoints.map((point) => `• ${point}`));
  }

  if (!signals.hasQuestion && !signals.hasMeeting && !signals.hasRequest && customPoints.length === 0) {
    lines.push("Wanted to confirm I've seen this and will follow up shortly with next steps.");
  }

  lines.push(
    "",
    tone === "Concise" ? "Let me know if anything's unclear." : "Let me know if you have any questions in the meantime.",
    "",
    SIGNOFFS[tone] || SIGNOFFS.Professional,
    "[Your name]"
  );

  return lines.join("\n");
}

export default function EmailReplyClient() {
  const [incoming, setIncoming] = useState("");
  const [points, setPoints] = useState("");
  const [tone, setTone] = useState("Professional");
  const [generating, setGenerating] = useState(false);
  const [reply, setReply] = useState("");
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const canGenerate = incoming.trim().length > 0 && !generating;

  const handleGenerate = () => {
    if (!canGenerate) return;
    setGenerating(true);
    setCopied(false);
    window.setTimeout(() => {
      setReply(buildReply({ incoming, points, tone }));
      setGenerating(false);
    }, 700);
  };

  const handleCopy = async () => {
    if (!reply) return;
    try {
      await navigator.clipboard.writeText(reply);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access denied — no-op, the text is still visible to copy manually.
    }
  };

  const handleSendToHumanizer = () => {
    if (!reply) return;
    setPendingDraft(reply);
    router.push("/tools/email-humanization");
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Email Reply Assistant</h1>
          <p className={styles.subtitle}>
            Paste the email you need to answer and we&rsquo;ll draft a clear, ready-to-send reply.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="incoming-email">
                Incoming email
              </label>
              <DraftEditor
                value={incoming}
                onChange={setIncoming}
                placeholder="Paste the email you're replying to..."
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="replyPoints" className={styles.label}>
                Anything specific to include? <span className={styles.optional}>(optional)</span>
              </label>
              <textarea
                id="replyPoints"
                className={styles.textarea}
                rows={4}
                placeholder={"e.g.\nConfirm Thursday 2pm works\nAttach the updated file\nAsk for one more week"}
                value={points}
                onChange={(e) => setPoints(e.target.value)}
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
                variant="primary"
                icon="reply"
                onClick={handleGenerate}
                disabled={!canGenerate}
                fullWidthOnMobile
              >
                {generating ? "Drafting Reply..." : "Generate Reply"}
              </Button>
            </div>
          </div>
        </AnimateIn>

        {reply && (
          <AnimateIn direction="up" className={styles.resultCard}>
            <div className={styles.resultHeader}>
              <span className={`material-symbols-outlined ${styles.resultIcon}`} aria-hidden="true">
                reply
              </span>
              <p className={styles.resultLabel}>Suggested Reply</p>
            </div>

            <pre className={styles.resultBody}>{reply}</pre>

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
