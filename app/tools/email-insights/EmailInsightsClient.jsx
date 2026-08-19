"use client";

import { useState } from "react";
import DraftEditor from "@/components/DraftEditor";
import Button from "@/components/Button";
import AnimateIn from "@/components/AnimateIn";
import styles from "./email-insights.module.css";

const EXAMPLE_EMAIL = `Hi team,

Thanks for the update on the migration. A couple of things before we move forward:

Could you send over the final data mapping doc by end of day Thursday? I also need to review the rollback plan before we sign off.

Quick reminder — the client call is scheduled for Monday at 10am, so let's make sure the staging environment is stable before then. Can someone also follow up with billing about the invoice discrepancy from last month?

One more thing: please make sure the release notes are finalized by 3/15 so legal has time to review.

Thanks,
Priya`;

const DATE_RE =
  /\b(mon|tues|wednes|thurs|fri|satur|sun)day\b|\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+\d{1,2}(st|nd|rd|th)?\b|\b\d{1,2}\/\d{1,2}(\/\d{2,4})?\b|\btomorrow\b|\btoday\b|\bnext week\b|\bthis week\b|\bend of (the )?(day|week|month)\b|\bby (eod|cob)\b|\b\d{1,2}(:\d{2})?\s?(am|pm)\b/i;

const REQUEST_RE =
  /\bcould you\b|\bcan you\b|\bwould you\b|\bplease\b|\bkindly\b|\bwould it be possible\b|\bmind (sending|sharing|checking)\b/i;

const TASK_RE =
  /\bneed to\b|\bneeds? to\b|\bmust\b|\bshould\b|\bmake sure\b|\bfollow up\b|\baction item\b|\bto-?do\b|\bdeadline\b|\bsubmit\b|\bfinaliz|\breview\b|\bcomplete\b|\bprepare\b|\bschedule\b|\bsign off\b/i;

function dedupe(list) {
  return [...new Set(list.map((s) => s.trim()))];
}

// Lightweight, fully client-side heuristic extraction — no backend call.
// Splits the email into sentences and buckets each one by keyword/pattern
// matches so the page has something real to show immediately.
function extractInsights(text) {
  const sentences = text
    .replace(/\r/g, "")
    .split(/\n+/)
    .flatMap((line) => line.split(/(?<=[.!?])\s+/))
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => s.length > 2 && !/^(hi|hello|hey|thanks|thank you|best|regards|cheers)[,!.]?$/i.test(s));

  const dates = [];
  const requests = [];
  const tasks = [];
  const keyPoints = [];

  sentences.forEach((sentence) => {
    let matched = false;
    if (DATE_RE.test(sentence)) {
      dates.push(sentence);
      matched = true;
    }
    if (REQUEST_RE.test(sentence)) {
      requests.push(sentence);
      matched = true;
    }
    if (TASK_RE.test(sentence)) {
      tasks.push(sentence);
      matched = true;
    }
    if (!matched && sentence.length > 25) {
      keyPoints.push(sentence);
    }
  });

  return {
    keyPoints: dedupe(keyPoints).slice(0, 5),
    tasks: dedupe(tasks).slice(0, 6),
    dates: dedupe(dates).slice(0, 6),
    requests: dedupe(requests).slice(0, 6),
  };
}

const SECTIONS = [
  { key: "keyPoints", icon: "lightbulb", label: "Key Points", empty: "No standout key points found." },
  { key: "tasks", icon: "task_alt", label: "Tasks & Action Items", empty: "No action items detected." },
  { key: "dates", icon: "event", label: "Important Dates", empty: "No dates or deadlines mentioned." },
  { key: "requests", icon: "forum", label: "Requests", empty: "No direct requests found." },
];

export default function EmailInsightsClient() {
  const [emailText, setEmailText] = useState("");
  const [extracting, setExtracting] = useState(false);
  const [insights, setInsights] = useState(null);

  const handleExtract = () => {
    if (!emailText.trim() || extracting) return;
    setExtracting(true);
    window.setTimeout(() => {
      setInsights(extractInsights(emailText));
      setExtracting(false);
    }, 600);
  };

  const handleUseExample = () => {
    setEmailText(EXAMPLE_EMAIL);
    setInsights(null);
  };

  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <h1 className={styles.title}>Email Insights</h1>
          <p className={styles.subtitle}>
            Paste in a long email or thread and we&rsquo;ll pull out the key points, tasks, dates,
            and requests — so you don&rsquo;t have to re-read the whole thing.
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
                  icon="insights"
                  onClick={handleExtract}
                  disabled={!emailText.trim() || extracting}
                  fullWidthOnMobile
                >
                  {extracting ? "Extracting..." : "Extract Insights"}
                </Button>
                <Button variant="secondary" icon="draft" onClick={handleUseExample} fullWidthOnMobile>
                  Try an Example
                </Button>
              </div>
            </div>
          </div>
        </AnimateIn>

        {insights && (
          <div className={styles.results}>
            {SECTIONS.map((section, index) => {
              const items = insights[section.key];
              return (
                <AnimateIn
                  key={section.key}
                  direction="up"
                  delay={index * 80}
                  className={styles.resultSection}
                >
                  <h2 className={styles.sectionTitle}>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {section.icon}
                    </span>
                    {section.label}
                    <span className={styles.sectionCount}>{items.length}</span>
                  </h2>

                  {items.length > 0 ? (
                    <ul className={styles.itemList}>
                      {items.map((item, i) => (
                        <li key={i} className={styles.item}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className={styles.emptyState}>{section.empty}</p>
                  )}
                </AnimateIn>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
