"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./admin-dashboard.module.css";
import AdminShell from "@/components/AdminShell";
import {
  getManagedUsers,
  getSystemLogs,
  getAdminDashboardStats,
  isMaintenanceMode,
  onAdminDataChange,
  getToolsUsageSummary,
} from "@/lib/admin-data";

const TREND_DATA = [
  { label: "Feb", value: 620 },
  { label: "Mar", value: 780 },
  { label: "Apr", value: 910 },
  { label: "May", value: 1040 },
  { label: "Jun", value: 1180 },
  { label: "Jul", value: 1360 },
];

const ACTIVITY_ICONS = {
  "Admin login": "login",
  "Password changed": "lock_reset",
  "Failed login attempt": "gpp_maybe",
  "Draft analyzed": "auto_awesome",
  "Account created": "person_add",
  "Draft exported": "ios_share",
  "Subscription upgraded": "workspace_premium",
};

function activityIconFor(action) {
  const key = Object.keys(ACTIVITY_ICONS).find((k) => action.includes(k));
  return ACTIVITY_ICONS[key] || "bolt";
}

// Small dependency-free area chart — matches the SVG chart already used
// on the user Dashboard (no charting library is installed in this
// project), just re-themed for admin totals rather than percentages.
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
    <svg viewBox={`0 0 ${width} ${height}`} className={styles.trendSvg} role="img" aria-label="Total logins trend chart">
      <defs>
        <linearGradient id="adminTrendFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3c262" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#f3c262" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#adminTrendFill)" />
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

function statusBadgeClass(status) {
  if (status === "Active") return styles.badgeActive;
  if (status === "Suspended") return styles.badgeSuspended;
  return styles.badgeInactive;
}

function roleBadgeClass(role) {
  return role === "Admin" ? styles.badgeAdmin : styles.badgeUser;
}

export default function AdminDashboardPage() {
  const [users, setUsers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, activeUsers: 0, totalAdmins: 0, totalLogins: 0 });
  const [maintenanceOn, setMaintenanceOn] = useState(false);
  const [toolsSummary, setToolsSummary] = useState({ totalTools: 0, activeTools: 0, totalUsage: 0 });

  useEffect(() => {
    function refresh() {
      setUsers(getManagedUsers());
      setLogs(getSystemLogs());
      setStats(getAdminDashboardStats());
      setMaintenanceOn(isMaintenanceMode());
      setToolsSummary(getToolsUsageSummary());
    }
    refresh();
    return onAdminDataChange(refresh);
  }, []);

  const recentUsers = users.slice(0, 5);
  const recentActivity = logs.slice(0, 5);

  return (
    <AdminShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Admin Dashboard</h1>
            <p className={styles.subtitle}>An overview of platform users, activity, and system health.</p>
          </div>
          <span className={`${styles.statusPill} ${maintenanceOn ? styles.statusPillOffline : ""}`}>
            <span className={styles.statusDot} aria-hidden="true" />
            {maintenanceOn ? "Maintenance Mode" : "All Systems Operational"}
          </span>
        </header>

        {/* Metrics Grid */}
        <section className={styles.metricsGrid}>
          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>Total Users</span>
              <span className={`material-symbols-outlined ${styles.metricIcon}`}>group</span>
            </div>
            <div className={styles.metricValue}>{stats.totalUsers}</div>
            <div className={styles.metricTrend}>+8% from last month</div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>Active Users</span>
              <span className={`material-symbols-outlined ${styles.metricIcon}`}>how_to_reg</span>
            </div>
            <div className={styles.metricValue}>{stats.activeUsers}</div>
            <div className={styles.metricTrend}>+5% from last month</div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>Total Admins</span>
              <span className={`material-symbols-outlined ${styles.metricIcon}`}>admin_panel_settings</span>
            </div>
            <div className={styles.metricValue}>{stats.totalAdmins}</div>
            <div className={styles.metricTrend}>Stable</div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>Website Status</span>
              <span className={`material-symbols-outlined ${styles.metricIcon}`}>dns</span>
            </div>
            <div className={styles.metricValue}>{maintenanceOn ? "Maintenance" : "Live"}</div>
            <div className={styles.metricTrend}>{maintenanceOn ? "Public access paused" : "Uptime 99.98%"}</div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>Total Logins</span>
              <span className={`material-symbols-outlined ${styles.metricIcon}`}>bolt</span>
            </div>
            <div className={styles.metricValue}>{stats.totalLogins}</div>
            <div className={styles.metricTrend}>+12% from last month</div>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>AI Tools Active</span>
              <span className={`material-symbols-outlined ${styles.metricIcon}`}>smart_toy</span>
            </div>
            <div className={styles.metricValue}>{toolsSummary.activeTools} / {toolsSummary.totalTools}</div>
            <div className={styles.metricTrend}>{toolsSummary.totalUsage.toLocaleString()} total uses</div>
          </div>
        </section>

        {/* Charts + Activity */}
        <section className={styles.chartsGrid}>
          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div>
                <h3 className={styles.cardTitle}>Platform Logins</h3>
                <p className={styles.cardSubtitle}>6-month view of total logins across the platform</p>
              </div>
            </div>
            <TrendChart data={TREND_DATA} />
          </div>

          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div>
                <h3 className={styles.cardTitle}>Recent Activity</h3>
                <p className={styles.cardSubtitle}>Latest actions across the platform</p>
              </div>
            </div>
            <div className={styles.activityList}>
              {recentActivity.map((log) => (
                <div key={log.id} className={styles.activityItem}>
                  <span className={styles.activityIcon} aria-hidden="true">
                    <span className="material-symbols-outlined">{activityIconFor(log.action)}</span>
                  </span>
                  <div className={styles.activityBody}>
                    <p className={styles.activityText}>{log.action}</p>
                    <p className={styles.activityMeta}>{log.user} · {log.date} at {log.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Quick Actions</h2>
          </div>
          <div className={styles.quickActionsGrid}>
            <Link href="/admin/tools" className={styles.quickActionCard}>
              <span className={styles.quickActionIcon} aria-hidden="true">
                <span className="material-symbols-outlined">smart_toy</span>
              </span>
              <div>
                <div className={styles.quickActionTitle}>Manage AI Tools</div>
                <div className={styles.quickActionHint}>Enable, rename, or reorder tools</div>
              </div>
            </Link>
            <Link href="/admin/users" className={styles.quickActionCard}>
              <span className={styles.quickActionIcon} aria-hidden="true">
                <span className="material-symbols-outlined">person_add</span>
              </span>
              <div>
                <div className={styles.quickActionTitle}>Add a User</div>
                <div className={styles.quickActionHint}>Create a new account manually</div>
              </div>
            </Link>
            <Link href="/admin/settings" className={styles.quickActionCard}>
              <span className={styles.quickActionIcon} aria-hidden="true">
                <span className="material-symbols-outlined">build</span>
              </span>
              <div>
                <div className={styles.quickActionTitle}>Maintenance Mode</div>
                <div className={styles.quickActionHint}>Toggle public site availability</div>
              </div>
            </Link>
            <Link href="/admin/logs" className={styles.quickActionCard}>
              <span className={styles.quickActionIcon} aria-hidden="true">
                <span className="material-symbols-outlined">receipt_long</span>
              </span>
              <div>
                <div className={styles.quickActionTitle}>View System Logs</div>
                <div className={styles.quickActionHint}>Audit recent platform activity</div>
              </div>
            </Link>
            <Link href="/admin/users" className={styles.quickActionCard}>
              <span className={styles.quickActionIcon} aria-hidden="true">
                <span className="material-symbols-outlined">group</span>
              </span>
              <div>
                <div className={styles.quickActionTitle}>Manage Users</div>
                <div className={styles.quickActionHint}>Edit roles, status, and access</div>
              </div>
            </Link>
          </div>
        </section>

        {/* Recent Users Table */}
        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Recent Users</h2>
            <Link href="/admin/users" className={styles.viewAllLink}>View All Users</Link>
          </div>
          <div className={styles.tableCard}>
            <div className={styles.tableScroll}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((u) => (
                    <tr key={u.id}>
                      <td>
                        <div className={styles.avatarCell}>
                          <span className={styles.avatarCircle} aria-hidden="true">
                            {u.name.trim().charAt(0).toUpperCase()}
                          </span>
                          <span className={styles.cellPrimary}>{u.name}</span>
                        </div>
                      </td>
                      <td className={styles.cellMuted}>{u.email}</td>
                      <td>
                        <span className={`${styles.badge} ${roleBadgeClass(u.role)}`}>{u.role}</span>
                      </td>
                      <td>
                        <span className={`${styles.badge} ${statusBadgeClass(u.status)}`}>{u.status}</span>
                      </td>
                      <td className={styles.cellMuted}>{u.createdDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </AdminShell>
  );
}
