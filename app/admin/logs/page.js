"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./admin-logs.module.css";
import AdminShell from "@/components/AdminShell";
import { getSystemLogs, onAdminDataChange } from "@/lib/admin-data";

const PAGE_SIZE = 6;

function statusBadgeClass(status, styles) {
  return status === "Success" ? styles.badgeSuccess : styles.badgeFailed;
}

function toCsv(rows) {
  const header = ["Date", "Time", "User", "Action", "IP Address", "Status"];
  const lines = rows.map((r) => [r.date, r.time, r.user, r.action, r.ip, r.status].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
  return [header.join(","), ...lines].join("\n");
}

function downloadCsv(rows) {
  const csv = toCsv(rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "system-logs.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function SystemLogsPage() {
  const [logs, setLogs] = useState([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [page, setPage] = useState(1);

  useEffect(() => {
    function refresh() {
      setLogs(getSystemLogs());
    }
    refresh();
    return onAdminDataChange(refresh);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return logs.filter((l) => {
      const matchesQuery =
        !q ||
        l.user.toLowerCase().includes(q) ||
        l.action.toLowerCase().includes(q) ||
        l.ip.toLowerCase().includes(q);
      const matchesStatus = statusFilter === "All" || l.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [logs, query, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageSafe = Math.min(page, totalPages);
  const pageItems = filtered.slice((pageSafe - 1) * PAGE_SIZE, pageSafe * PAGE_SIZE);

  return (
    <AdminShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>System Logs</h1>
            <p className={styles.subtitle}>A record of authentication events and platform activity.</p>
          </div>
        </header>

        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <span className="material-symbols-outlined" aria-hidden="true">search</span>
            <input
              type="text"
              placeholder="Search by user, action, or IP…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <select
            className={styles.filterSelect}
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by status"
          >
            <option value="All">All Statuses</option>
            <option value="Success">Success</option>
            <option value="Failed">Failed</option>
          </select>

          <button type="button" className={styles.addUserBtn} onClick={() => downloadCsv(filtered)}>
            <span className="material-symbols-outlined" aria-hidden="true">ios_share</span>
            Export
          </button>
        </div>

        <div className={styles.tableCard}>
          {pageItems.length === 0 ? (
            <div className={styles.emptyState}>
              <span className={`material-symbols-outlined ${styles.emptyStateIcon}`} aria-hidden="true">
                receipt_long
              </span>
              <p>No log entries match your search or filters.</p>
            </div>
          ) : (
            <>
              <div className={styles.tableScroll}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Time</th>
                      <th>User</th>
                      <th>Action</th>
                      <th>IP Address</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pageItems.map((log) => (
                      <tr key={log.id}>
                        <td className={styles.cellMuted}>{log.date}</td>
                        <td className={styles.cellMuted}>{log.time}</td>
                        <td className={styles.cellPrimary}>{log.user}</td>
                        <td>{log.action}</td>
                        <td className={styles.cellMuted}>{log.ip}</td>
                        <td><span className={`${styles.badge} ${statusBadgeClass(log.status, styles)}`}>{log.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className={styles.pagination}>
                <span className={styles.paginationInfo}>
                  Showing {(pageSafe - 1) * PAGE_SIZE + 1}–{Math.min(pageSafe * PAGE_SIZE, filtered.length)} of {filtered.length} entries
                </span>
                <div className={styles.paginationControls}>
                  <button type="button" className={styles.pageBtn} disabled={pageSafe === 1} onClick={() => setPage((p) => p - 1)}>
                    <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>chevron_left</span>
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`${styles.pageBtn} ${n === pageSafe ? styles.pageBtnActive : ""}`}
                      onClick={() => setPage(n)}
                    >
                      {n}
                    </button>
                  ))}
                  <button type="button" className={styles.pageBtn} disabled={pageSafe === totalPages} onClick={() => setPage((p) => p + 1)}>
                    <span className="material-symbols-outlined" style={{ fontSize: "1rem" }}>chevron_right</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </AdminShell>
  );
}
