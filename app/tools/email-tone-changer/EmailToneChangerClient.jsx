"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const EXAMPLE_EMAIL = `Hey,

Just checking in on the report. I need it soon, can you send it over? Also let me know if there are any issues with the numbers.

Thanks`;

const TONES = [
  "Professional",
  "Friendly",
  "Formal",
  "Casual",
  "Polite",
  "Confident",
  "Assertive",
  "Apologetic",
];

const TONE_ICON = {
  Professional: "work",
  Friendly: "sentiment_satisfied",
  Formal: "gavel",
  Casual: "waving_hand",
  Polite: "volunteer_activism",
  Confident: "bolt",
  Assertive: "campaign",
  Apologetic: "sentiment_dissatisfied",
};

const OPENERS = {
  Professional: "I hope you're doing well.",
  Friendly: "Hope you're having a great week!",
  Formal: "I trust this message finds you well.",
  Casual: "Hope things are going well on your end!",
  Polite: "I hope I'm not catching you at a busy moment.",
  Confident: "I'll keep this brief and to the point.",
  Assertive: "I want to follow up directly on this.",
  Apologetic: "I'm sorry to add to your inbox, but I wanted to follow up.",
};

const CLOSERS = {
  Professional: "Please let me know if you have any questions.",
  Friendly: "Let me know if you need anything from me!",
  Formal: "Please do not hesitate to reach out should you require further information.",
  Casual: "Just let me know if you need anything else!",
  Polite: "I'd really appreciate your help with this whenever you get a chance.",
  Confident: "I'm confident we can get this sorted quickly.",
  Assertive: "I'd appreciate a response by end of day.",
  Apologetic: "Sorry again for the extra ask, and thank you for your patience.",
};

const SIGNOFFS = {
  Professional: "Best regards,",
  Friendly: "Talk soon,",
  Formal: "Sincerely,",
  Casual: "Cheers,",
  Polite: "Many thanks,",
  Confident: "Best,",
  Assertive: "Regards,",
  Apologetic: "With apologies,",
};

const REPLACEMENTS = {
  Professional: [[/\bhey\b/gi, "Hi"], [/\bgonna\b/gi, "going to"], [/\basap\b/gi, "as soon as possible"]],
  Friendly: [[/\bhi\b/gi, "Hey"], [/\bregards\b/gi, "cheers"]],
  Formal: [
    [/\bhey\b/gi, "Dear"],
    [/\bhi\b/gi, "Dear"],
    [/\bthanks\b/gi, "thank you"],
    [/\bcan you\b/gi, "would you kindly"],
    [/\bgonna\b/gi, "going to"],
  ],
  Casual: [[/\bDear\b/gi, "Hey"], [/\bregarding\b/gi, "about"], [/\bhowever\b/gi, "but"]],
  Polite: [[/\bcan you\b/gi, "would you mind"], [/\bneed\b/gi, "would appreciate"]],
  Confident: [[/\bi think\b/gi, "I know"], [/\bmaybe\b/gi, "I recommend"], [/\bi hope\b/gi, "I expect"]],
  Assertive: [
    [/\bcould you\b/gi, "please"],
    [/\bi was wondering if\b/gi, "I need"],
    [/\bmaybe\b/gi, ""],
    [/\bjust\b/gi, ""],
  ],
  Apologetic: [
    [/\bi need\b/gi, "I'm sorry to ask, but I need"],
    [/\bcan you\b/gi, "would it be possible for you to"],
  ],
};

function extractBody(text) {
  return text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !/^(hi|hello|hey|dear)[,!.\s]/i.test(l) && !/^(thanks|thank you|best|regards|cheers|sincerely)[,!.]?$/i.test(l))
    .join(" ");
}

// Client-side heuristic rewrite: strips greeting/sign-off from the pasted
// text, applies tone-specific word swaps to the remaining body, then
// wraps it with a tone-appropriate opener, closer, and sign-off.
function changeTone(text, tone) {
  let body = extractBody(text) || text.trim();

  (REPLACEMENTS[tone] || []).forEach(([pattern, replacement]) => {
    body = body.replace(pattern, replacement);
  });
  body = body.replace(/\s{2,}/g, " ").trim();

  const opener = OPENERS[tone] || OPENERS.Professional;
  const closer = CLOSERS[tone] || CLOSERS.Professional;
  const signoff = SIGNOFFS[tone] || SIGNOFFS.Professional;

  const parts = ["Hi there,", "", opener, body, "", closer, "", signoff, "[Your name]"];
  return parts.join("\n");
}

export default function EmailToneChangerClient() {
  const [emailText, setEmailText] = useState("");
  const [tone, setTone] = useState("Professional");
  const [converting, setConverting] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleConvert = () => {
    if (!emailText.trim() || converting) return;
    setConverting(true);
    setCopied(false);
    window.setTimeout(() => {
      setResult(changeTone(emailText, tone));
      setConverting(false);
    }, 650);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setResult(null);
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
          <h1 className={styles.title}>Email Tone Changer</h1>
          <p className={styles.subtitle}>
            Paste your email, pick a tone, and we&rsquo;ll rewrite it to match — from formal and
            assertive to friendly and apologetic.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={emailText}
              onChange={setEmailText}
              placeholder="Paste the email you want to change the tone of..."
            />

            <div className={styles.field}>
              <span className={styles.label}>Choose a tone</span>
              <div className={styles.chipRow}>
                {TONES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`${styles.chip} ${tone === t ? styles.chipActive : ""}`}
                    onClick={() => setTone(t)}
                    aria-pressed={tone === t}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon={TONE_ICON[tone] || "tune"}
                  onClick={handleConvert}
                  disabled={!emailText.trim() || converting}
                  fullWidthOnMobile
                >
                  {converting ? "Rewriting..." : `Rewrite as ${tone}`}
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
                {TONE_ICON[tone] || "tune"}
              </span>
              <div>
                <p className={styles.resultLabel}>Rewritten Email</p>
                <p className={styles.resultSubject}>{tone} tone</p>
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
              <Button variant="ghost" icon="refresh" onClick={handleConvert}>
                Regenerate
              </Button>
            </div>
          </AnimateIn>
        )}
      </div>
    </div>
  );
}
