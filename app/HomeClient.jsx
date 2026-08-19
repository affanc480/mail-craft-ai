"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import FeatureCard from "@/components/FeatureCard";
import AnimateIn from "@/components/AnimateIn";
import styles from "./page.module.css";
import { consumePendingDraft, saveDraft } from "@/lib/drafts";

const FEATURES = [
  {
    icon: "psychology",
    title: "Tone Intelligence",
    description: "Sophisticated NLP detection for pushy or overly corporate phrasing.",
  },
  {
    icon: "verified_user",
    title: "Humanization Engine",
    description: "Transforms AI-sounding templates into authentic human communication.",
  },
  {
    icon: "track_changes",
    title: "Spam-Free Check",
    description: "Flags \u201ctrigger\u201d words that commonly trigger Gmail & Outlook spam filters.",
  },
];

export default function HomeClient() {
  const [draft, setDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [justSaved, setJustSaved] = useState(false);
  const router = useRouter();

  // If the user arrived here by clicking a saved draft, load its content
  // into the editor so they can pick up editing immediately.
  useEffect(() => {
    const pending = consumePendingDraft();
    if (pending) setDraft(pending);
  }, []);

  const handleAnalyze = () => {
    if (!draft.trim() || submitting) return;
    setSubmitting(true);
    // In production this would POST the draft to the analysis API and
    // route to the result once a response comes back. For now we route
    // straight to the Analysis screen.
    router.push("/analysis");
  };

  // Saves the current editor content to Saved Drafts / Recent Drafts.
  // Intentionally does NOT clear the textarea afterwards — the user should
  // be able to keep editing right where they left off.
  const handleSaveDraft = () => {
    if (!draft.trim()) return;
    saveDraft(draft);
    setJustSaved(true);
    window.clearTimeout(handleSaveDraft._timer);
    handleSaveDraft._timer = window.setTimeout(() => setJustSaved(false), 2500);
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Paste your email draft</h1>
          <p className={styles.subtitle}>
            Input your cold outreach script. We&rsquo;ll analyze the tone, personalize the
            language, and help you land in the primary inbox.
          </p>
        </AnimateIn>

        <AnimateIn direction="up" delay={120} className={styles.card}>
          <div className={styles.cardInner}>
            <DraftEditor
              value={draft}
              onChange={setDraft}
              placeholder="Type or paste your cold outreach email here..."
            />

            <div className={styles.actions}>
              <div className={styles.buttonRow}>
                <Button
                  variant="primary"
                  icon="auto_awesome"
                  onClick={handleAnalyze}
                  disabled={!draft.trim() || submitting}
                  fullWidthOnMobile
                >
                  {submitting ? "Analyzing..." : "Analyze Email"}
                </Button>
                <Button
                  variant="secondary"
                  icon="save"
                  onClick={handleSaveDraft}
                  disabled={!draft.trim()}
                  fullWidthOnMobile
                >
                  Save Draft
                </Button>
              </div>

              {justSaved ? (
                <div className={styles.saveConfirm} role="status">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    check_circle
                  </span>
                  <p>Draft saved — find it under Saved Drafts</p>
                </div>
              ) : (
                <div className={styles.hint}>
                  <span className="material-symbols-outlined" aria-hidden="true">
                    info
                  </span>
                  <p>We&rsquo;ll check the tone and suggest improvements</p>
                </div>
              )}
            </div>
          </div>
        </AnimateIn>

        <div className={styles.features}>
          {FEATURES.map((feature, index) => (
            <AnimateIn key={feature.title} direction="up" delay={200 + index * 100}>
              <FeatureCard {...feature} />
            </AnimateIn>
          ))}
        </div>
      </div>
    </div>
  );
}
