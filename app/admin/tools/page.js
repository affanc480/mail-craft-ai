"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./admin-tools.module.css";
import AdminShell from "@/components/AdminShell";
import {
  getToolsConfig,
  getToolsUsageSummary,
  updateToolConfig,
  toggleToolEnabled,
  moveToolConfig,
  resetToolConfig,
  onAdminDataChange,
} from "@/lib/admin-data";
import { getToolDefaults } from "@/lib/tools-nav";

export default function AdminToolsPage() {
  const [tools, setTools] = useState([]);
  const [summary, setSummary] = useState({ totalTools: 0, activeTools: 0, totalUsage: 0 });
  const [selectedId, setSelectedId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dirty, setDirty] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    function refresh() {
      const list = [...getToolsConfig()].sort((a, b) => a.order - b.order);
      setTools(list);
      setSummary(getToolsUsageSummary());
      setSelectedId((current) => current || (list[0] ? list[0].id : ""));
    }
    refresh();
    return onAdminDataChange(refresh);
  }, []);

  useEffect(() => {
    const tool = tools.find((t) => t.id === selectedId);
    if (!tool) return;
    setTitle(tool.title || "");
    setDescription(tool.description || "");
    setDirty(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, tools.length]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const selectedTool = tools.find((t) => t.id === selectedId);
  const selectedDefaults = selectedTool ? getToolDefaults(selectedTool.id) : null;

  function handleSelectTool(id) {
    if (dirty) {
      const ok = window.confirm("You have unsaved changes to this tool. Discard them and switch?");
      if (!ok) return;
    }
    setSelectedId(id);
  }

  function handleToggle(id, e) {
    e.stopPropagation();
    toggleToolEnabled(id);
    setToast("Tool visibility updated");
  }

  function handleMove(id, direction, e) {
    e.stopPropagation();
    moveToolConfig(id, direction);
  }

  function handleSave() {
    if (!selectedId) return;
    updateToolConfig(selectedId, { title, description });
    setDirty(false);
    setToast("Tool saved successfully");
  }

  function handleReset() {
    if (!selectedId) return;
    resetToolConfig(selectedId);
    setToast("Reset to default copy");
  }

  return (
    <AdminShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <div className={styles.eyebrows}>
              <span className={styles.eyebrow}>AI Tools</span>
              <span className={styles.eyebrow}>User Panel &amp; Public Site</span>
            </div>
            <h1 className={styles.title}>Manage AI Tools</h1>
            <p className={styles.subtitle}>
              Control which tools appear in the public Tools menu and the user dashboard, and edit how they&rsquo;re described.
            </p>
          </div>
        </header>

        <section className={styles.metricsRow}>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Total Tools</div>
            <div className={styles.metricValue}>{summary.totalTools}</div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Active Tools</div>
            <div className={styles.metricValue}>{summary.activeTools} / {summary.totalTools}</div>
          </div>
          <div className={styles.metricCard}>
            <div className={styles.metricLabel}>Total Uses (All Time)</div>
            <div className={styles.metricValue}>{summary.totalUsage.toLocaleString()}</div>
          </div>
        </section>

        <div className={styles.layout}>
          {/* Tool list */}
          <div className={styles.catalogList}>
            <span className={styles.catalogLabel}>All Tools</span>
            {tools.map((tool, i) => {
              const base = getToolDefaults(tool.id) || {};
              return (
                <div
                  key={tool.id}
                  role="button"
                  tabIndex={0}
                  className={`${styles.catalogCard} ${tool.id === selectedId ? styles.catalogCardActive : ""} ${!tool.enabled ? styles.toolCardDisabled : ""}`}
                  onClick={() => handleSelectTool(tool.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleSelectTool(tool.id);
                    }
                  }}
                >
                  <div>
                    <div className={styles.catalogCardName}>{tool.title}</div>
                    <div className={styles.catalogCardMeta}>
                      {tool.enabled ? "Visible to users" : "Hidden from users"} · {(tool.usageCount || 0).toLocaleString()} uses
                    </div>
                  </div>
                  <div className={styles.reorderCol} onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className={styles.reorderBtn}
                      aria-label={`Move ${tool.title} up`}
                      disabled={i === 0}
                      onClick={(e) => handleMove(tool.id, "up", e)}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">expand_less</span>
                    </button>
                    <button
                      type="button"
                      className={styles.reorderBtn}
                      aria-label={`Move ${tool.title} down`}
                      disabled={i === tools.length - 1}
                      onClick={(e) => handleMove(tool.id, "down", e)}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">expand_more</span>
                    </button>
                  </div>
                  <span className={tool.enabled ? styles.statusDotOn : styles.statusDotOff} aria-hidden="true" />
                </div>
              );
            })}
          </div>

          {/* Selected tool editor */}
          <div className={styles.panel}>
            {!selectedTool ? (
              <div className={styles.noCatalogSelected}>
                <span className="material-symbols-outlined" aria-hidden="true">smart_toy</span>
                <p>Select a tool on the left to edit it.</p>
              </div>
            ) : (
              <>
                <div className={styles.panelHeader}>
                  <div className={styles.panelHeaderLeft}>
                    <span className={styles.panelIcon} aria-hidden="true">
                      <span className="material-symbols-outlined">{selectedDefaults?.icon || "smart_toy"}</span>
                    </span>
                    <div>
                      <div className={styles.panelHeaderTitleRow}>
                        <span className={styles.panelTitle}>{selectedTool.title}</span>
                        <span className={`${styles.badge} ${selectedTool.enabled ? styles.badgeEnabled : styles.badgeDisabled}`}>
                          {selectedTool.enabled ? "Enabled" : "Disabled"}
                        </span>
                      </div>
                      <div className={styles.panelSubtitle}>{selectedDefaults?.href}</div>
                    </div>
                  </div>
                  <div className={styles.panelHeaderActions}>
                    <button
                      type="button"
                      className={`${styles.toggle} ${selectedTool.enabled ? styles.toggleOn : ""}`}
                      role="switch"
                      aria-checked={selectedTool.enabled}
                      aria-label={selectedTool.enabled ? "Disable tool" : "Enable tool"}
                      onClick={(e) => handleToggle(selectedTool.id, e)}
                    />
                    <button type="button" className={styles.saveBtn} onClick={handleSave}>
                      <span className="material-symbols-outlined" aria-hidden="true">save</span>
                      Save Tool
                    </button>
                  </div>
                </div>

                <div className={styles.usageGrid}>
                  <div className={styles.usageStat}>
                    <div className={styles.usageStatLabel}>Total Uses</div>
                    <div className={styles.usageStatValue}>{(selectedTool.usageCount || 0).toLocaleString()}</div>
                  </div>
                  <div className={styles.usageStat}>
                    <div className={styles.usageStatLabel}>Visibility</div>
                    <div className={styles.usageStatValue}>{selectedTool.enabled ? "Live" : "Hidden"}</div>
                  </div>
                  <div className={styles.usageStat}>
                    <div className={styles.usageStatLabel}>Last Updated</div>
                    <div className={styles.usageStatValue}>{selectedTool.updatedAt || "—"}</div>
                  </div>
                </div>

                <div className={styles.field} style={{ marginBottom: "1.25rem" }}>
                  <label className={styles.label} htmlFor="toolTitle">Display Title</label>
                  <input
                    id="toolTitle"
                    className={styles.input}
                    value={title}
                    onChange={(e) => { setTitle(e.target.value); setDirty(true); }}
                  />
                </div>

                <div className={styles.field} style={{ marginBottom: "1.75rem" }}>
                  <label className={styles.label} htmlFor="toolDesc">Description</label>
                  <textarea
                    id="toolDesc"
                    className={styles.textarea}
                    value={description}
                    onChange={(e) => { setDescription(e.target.value); setDirty(true); }}
                  />
                </div>

                <div className={styles.panelHeaderActions}>
                  {selectedDefaults?.href && (
                    <Link href={selectedDefaults.href} target="_blank" className={styles.linkBtn}>
                      <span className="material-symbols-outlined" aria-hidden="true">open_in_new</span>
                      View Live Page
                    </Link>
                  )}
                  <button type="button" className={styles.linkBtn} onClick={handleReset}>
                    <span className="material-symbols-outlined" aria-hidden="true">restart_alt</span>
                    Reset to Default
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      {toast && (
        <div className={styles.toast} role="status">
          <span className="material-symbols-outlined" aria-hidden="true">check_circle</span>
          {toast}
        </div>
      )}
    </AdminShell>
  );
}
