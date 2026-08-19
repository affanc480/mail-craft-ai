"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./analysis.module.css";
import AccountShell from "@/components/AccountShell";
import { getDrafts, setPendingDraft, onDraftsChange } from "@/lib/drafts";

function relativeDate(timestamp) {
  const diffMs = Date.now() - timestamp;
  const hours = Math.round(diffMs / (1000 * 60 * 60));
  if (hours < 1) return "Just now";
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const days = Math.round(hours / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return new Date(timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

const TREND_DATA = [
  { label: "Feb", value: 18 },
  { label: "Mar", value: 26 },
  { label: "Apr", value: 22 },
  { label: "May", value: 34 },
  { label: "Jun", value: 41 },
  { label: "Jul", value: 51 },
];

const SCORE_SEGMENTS = [
  { label: "Excellent (90-100%)", value: 68, color: "#16a34a" },
  { label: "Good (75-89%)", value: 24, color: "#f3c262" },
  { label: "Needs Work (<75%)", value: 8, color: "#ef4444" },
];

// Small dependency-free line/area chart — no charting library is installed
// in this project, so this draws directly to SVG.
function TrendChart({ data }) {
  const width = 560;
  const height = 200;
  const padding = 28;
  const max = Math.max(...data.map((d) => d.value));
  const stepX = (width - padding * 2) / (data.length - 1);

  const points = data.map((d, i) => {
    const x = padding + i * stepX;
    const y = height - padding - (d.value / max) * (height - padding * 2);
    return { x, y, ...d };
  });

  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={styles.trendSvg} role="img" aria-label="Draft activity trend chart">
      <defs>
        <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3c262" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f3c262" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#trendFill)" />
      <path d={linePath} fill="none" stroke="#031b33" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p) => (
        <circle key={p.label} cx={p.x} cy={p.y} r="4" fill="#031b33" />
      ))}
      {points.map((p) => (
        <text key={`${p.label}-label`} x={p.x} y={height - 6} textAnchor="middle" className={styles.trendAxisLabel}>
          {p.label}
        </text>
      ))}
    </svg>
  );
}

// Small dependency-free donut chart built from stacked stroke-dasharray
// segments on a single circle.
function DonutChart({ segments }) {
  const size = 180;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  let offsetSoFar = 0;

  return (
    <div className={styles.donutWrap}>
      <svg viewBox={`0 0 ${size} ${size}`} className={styles.donutSvg} role="img" aria-label="Score breakdown chart">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#f1f5f9" strokeWidth="20" />
        {segments.map((seg) => {
          const dash = (seg.value / 100) * circumference;
          const circle = (
            <circle
              key={seg.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="20"
              strokeDasharray={`${dash} ${circumference - dash}`}
              strokeDashoffset={-offsetSoFar}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
              strokeLinecap="butt"
            />
          );
          offsetSoFar += dash;
          return circle;
        })}
        <text x={size / 2} y={size / 2 - 4} textAnchor="middle" className={styles.donutCenterValue}>
          94%
        </text>
        <text x={size / 2} y={size / 2 + 16} textAnchor="middle" className={styles.donutCenterLabel}>
          Avg Score
        </text>
      </svg>
      <ul className={styles.donutLegend}>
        {segments.map((seg) => (
          <li key={seg.label} className={styles.donutLegendItem}>
            <span className={styles.donutSwatch} style={{ backgroundColor: seg.color }} />
            <span>{seg.label}</span>
            <strong>{seg.value}%</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DashboardPage() {
  const [recentDrafts, setRecentDrafts] = useState([]);
  const router = useRouter();

  useEffect(() => {
    setRecentDrafts(getDrafts().slice(0, 2));
    return onDraftsChange(() => setRecentDrafts(getDrafts().slice(0, 2)));
  }, []);

  function openDraft(draft) {
    setPendingDraft(draft.content);
    router.push("/");
  }

  return (
    <AccountShell>
    <main className={styles.container}>
      {/* Header */}
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subtitle}>Here is an overview of your email humanization metrics and recent activity.</p>
        </div>
        <Link href="/" className={styles.newDraftBtn}>
          <span className="material-symbols-outlined">add</span>
          New Analysis
        </Link>
      </header>

      {/* Metrics Grid */}
      <section className={styles.metricsGrid}>
        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>Total Drafts Processed</span>
            <span className={`material-symbols-outlined ${styles.metricIcon}`}>mail</span>
          </div>
          <div className={styles.metricValue}>142</div>
          <div className={styles.metricTrend}>+12% from last month</div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>Average Human Score</span>
            <span className={`material-symbols-outlined ${styles.metricIcon}`}>psychology</span>
          </div>
          <div className={styles.metricValue}>94%</div>
          <div className={styles.metricTrend}>+5% quality improvement</div>
        </div>

        <div className={styles.metricCard}>
          <div className={styles.metricHeader}>
            <span className={styles.metricLabel}>Monthly Credits Remaining</span>
            <span className={`material-symbols-outlined ${styles.metricIcon}`}>bolt</span>
          </div>
          <div className={styles.metricValue}>160 / 500</div>
          <div className={styles.metricTrend}>Renews on Aug 1</div>
        </div>
      </section>

      {/* Charts */}
      <section className={styles.chartsGrid}>
        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div>
              <h3 className={styles.cardTitle}>Draft Activity Trend</h3>
              <p className={styles.cardSubtitle}>6-month view of drafts humanized</p>
            </div>
          </div>
          <TrendChart data={TREND_DATA} />
        </div>

        <div className={styles.chartCard}>
          <div className={styles.chartHeader}>
            <div>
              <h3 className={styles.cardTitle}>Score Breakdown</h3>
              <p className={styles.cardSubtitle}>Human score distribution this month</p>
            </div>
          </div>
          <DonutChart segments={SCORE_SEGMENTS} />
        </div>
      </section>

      {/* Recent Activity Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Recent Drafts</h2>
          {/* <Link href="/drafts" className={styles.viewAllLink}>View All Drafts</Link> */}
        </div>

        {recentDrafts.length === 0 ? (
          <div className={styles.chartCard}>
            <p className={styles.cardSubtitle}>
              No drafts yet — save one from the Humanizer and it&rsquo;ll show up here.
            </p>
          </div>
        ) : (
          <div className={styles.recentGrid}>
            {recentDrafts.map((d) => (
              <button
                key={d.id}
                type="button"
                className={styles.draftCard}
                onClick={() => openDraft(d)}
              >
                <div className={styles.draftHeader}>
                  <span className={styles.tag}>{d.tag}</span>
                  <span className={styles.date}>{relativeDate(d.updatedAt)}</span>
                </div>
                <h3 className={styles.draftTitle}>{d.title}</h3>
                <p className={styles.draftSnippet}>&ldquo;{d.snippet}&rdquo;</p>
                <div className={styles.draftFooter}>
                  <span className={d.score ? styles.score : styles.scoreNeutral}>
                    {d.score ? `${d.score}% Human Score` : "Not analyzed yet"}
                  </span>
                  <span className={styles.actionBtn}>Open</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </section>
    </main>
    </AccountShell>
  );
}