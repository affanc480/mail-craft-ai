"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TOOLS } from "@/lib/tools-nav";
import { getActiveTools, onAdminDataChange } from "@/lib/admin-data";
import styles from "./ToolsMenu.module.css";

export default function ToolsMenu() {
  const [open, setOpen] = useState(false);
  // Starts from the static defaults (matches server render 1:1, so no
  // hydration mismatch) then swaps in whatever the admin has configured —
  // enabled/disabled, renamed, and reordered — as soon as we're on the
  // client. Re-reads whenever an admin makes a change in another tab/page.
  const [tools, setTools] = useState(TOOLS);
  const closeTimer = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    function refresh() {
      setTools(getActiveTools());
    }
    refresh();
    return onAdminDataChange(refresh);
  }, []);

  const openMenu = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  };

  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 150);
  };

  // Close on outside click (covers keyboard/touch users who tapped the
  // trigger) and on Escape.
  useEffect(() => {
    function handleClick(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    function handleKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={styles.trigger}
        aria-haspopup="true"
        aria-expanded={open}
        onFocus={openMenu}
        onClick={() => setOpen((o) => !o)}
      >
        Tools
        <span
          className={`material-symbols-outlined ${styles.chevron} ${open ? styles.chevronOpen : ""}`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      <div className={`${styles.panel} ${open ? styles.panelOpen : ""}`} role="menu">
        <div className={styles.grid}>
          {tools.map((tool) => (
            <Link
              key={tool.id}
              href={tool.href}
              className={styles.item}
              role="menuitem"
              onClick={() => setOpen(false)}
            >
              <span className={styles.itemIcon} aria-hidden="true">
                <span className="material-symbols-outlined">{tool.icon}</span>
              </span>
              <span className={styles.itemText}>
                <span className={styles.itemTitle}>{tool.title}</span>
                <span className={styles.itemDescription}>{tool.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
