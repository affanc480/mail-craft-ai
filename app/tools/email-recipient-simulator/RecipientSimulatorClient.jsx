"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "../_shared/tool-shared.module.css";

const EXAMPLE_EMAIL = `Hi team,

We need the final deliverables submitted by end of day Friday, no exceptions. Please make sure everything is reviewed and approved before then — I don't want any last-minute surprises.

Let me know if there are any blockers.

Thanks,
Morgan`;

const URGENT_RE = /\bno exceptions\b|\bmust\b|\basap\b|\bimmediately\b|\bright away\b|\bdon't want\b|\bneed\b.*\bby\b/i;
const DEADLINE_RE = /\bby (end of day|eod|tomorrow|friday|monday|tuesday|wednesday|thursday|saturday|sunday)\b|\b\d{1,2}\/\d{1,2}\b/i;
const POLITE_RE = /\bplease\b|\bthanks\b|\bthank you\b|\bappreciate\b|\blet me know\b/i;
const CRITICAL_TONE_RE = /\bshould have\b|\bdisappointed\b|\bfailed to\b|\bagain\b|\bstill haven't\b/i;
const CLEAR_ACTION_RE = /\bplease\b.*\b(submit|send|review|complete|confirm|approve)\b|\bmake sure\b/i;

function buildPerspectives(text) {
  const hasUrgency = URGENT_RE.test(text);
  const hasDeadline = DEADLINE_RE.test(text);
  const isPolite = POLITE_RE.test(text);
  const isCritical = CRITICAL_TONE_RE.test(text);
  const hasClearAction = CLEAR_ACTION_RE.test(text);

  const client = (() => {
    if (isCritical) return "Sounds tense — a client reading this may feel like they're being blamed for something.";
    if (hasUrgency && !isPolite) return "Sounds professional but slightly demanding given the firm deadline language.";
    if (isPolite) return "Reads as professional and courteous — a client would likely appreciate the clarity.";
    return "Reads as straightforward and businesslike, without much warmth either way.";
  })();

  const employee = (() => {
    if (hasUrgency && hasDeadline) return "The deadline feels strict, and the tone could come across as pressuring rather than motivating.";
    if (isCritical) return "This could feel discouraging — an employee may read it as a pointed criticism.";
    if (isPolite && hasDeadline) return "The deadline is clear but softened by the polite tone, so it should land as reasonable.";
    return "Feels like a routine ask — an employee likely wouldn't read much urgency into it.";
  })();

  const manager = (() => {
    if (hasClearAction && hasDeadline) return "The requested action and deadline are both clear, which makes this easy to prioritize and delegate.";
    if (!hasClearAction) return "A manager might find this a little vague on exactly what action is expected next.";
    return "Comes across as reasonably clear, though the priority level isn't fully obvious.";
  })();

  return [
    { role: "As a client", icon: "handshake", text: client },
    { role: "As an employee", icon: "badge", text: employee },
    { role: "As a manager", icon: "supervisor_account", text: manager },
  ];
}

export default function RecipientSimulatorClient() {
  const [emailText, setEmailText] = useState("");
  const [simulating, setSimulating] = useState(false);
  const [perspectives, setPerspectives] = useState(null);

  const handleSimulate = () => {
    if (!emailText.trim() || simulating) return;
    setSimulating(true);
    window.setTimeout(() => {
      setPerspectives(buildPerspectives(emailText));
      setSimulating(false);
    }, 650);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setPerspectives(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Recipient Simulator</h1>
          <p className={styles.subtitle}>
            The same email lands differently depending on who reads it. See how a client, an
            employee, and a manager might each interpret yours.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={100} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={emailText}
              onChange={setEmailText}
              placeholder="Paste the email you want to test different perspectives on..."
            />

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon="groups"
                  onClick={handleSimulate}
                  disabled={!emailText.trim() || simulating}
                  fullWidthOnMobile
                >
                  {simulating ? "Simulating..." : "Simulate Reactions"}
                </Button>
                <Button variant="secondary" icon="draft" onClick={handleUseExample} fullWidthOnMobile>
                  Try an Example
                </Button>
              </div>
            </div>
          </div>
        </AnimateIn>

        {perspectives && (
          <div className={styles.perspectiveGrid}>
            {perspectives.map((p, index) => (
              <AnimateIn key={p.role} direction="up" delay={index * 90} className={styles.perspectiveCard}>
                <div className={styles.perspectiveHeader}>
                  <span className={`material-symbols-outlined ${styles.perspectiveIcon}`} aria-hidden="true">
                    {p.icon}
                  </span>
                  <span className={styles.perspectiveTitle}>{p.role}</span>
                </div>
                <p className={styles.perspectiveText}>{p.text}</p>
              </AnimateIn>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
