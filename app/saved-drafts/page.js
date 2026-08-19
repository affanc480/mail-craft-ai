"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AccountShell from "@/components/AccountShell";
import styles from "@/components/AccountPage.module.css";
import { setPendingDraft, getDrafts, deleteDraft, onDraftsChange } from "@/lib/drafts";

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function SavedDraftsPage() {
  const [drafts, setDrafts] = useState([]);
  const router = useRouter();

  // Load from the (localStorage-backed) drafts store on mount, and stay in
  // sync if a draft is saved/deleted elsewhere (e.g. the Home page) while
  // this tab is open.
  useEffect(() => {
    setDrafts(getDrafts());
    return onDraftsChange(() => setDrafts(getDrafts()));
  }, []);

  function openDraft(draft) {
    // Hand the draft's full text to the Humanizer page and navigate there
    // so the user can pick up editing right where they left off.
    setPendingDraft(draft.content);
    router.push("/");
  }

  function removeDraft(id) {
    deleteDraft(id);
    setDrafts(getDrafts());
  }

  return (
    <AccountShell>
      <main className={styles.container}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Saved Drafts</h1>
            <p className={styles.subtitle}>Drafts you've saved to finish or send later.</p>
          </div>
          <Link href="/" className={styles.primaryBtn}>
            <span className="material-symbols-outlined">add</span>
            New Draft
          </Link>
        </header>

        {drafts.length === 0 ? (
          <div className={styles.emptyState}>You don't have any saved drafts yet.</div>
        ) : (
          <div className={styles.list}>
            {drafts.map((d) => (
              <div
                key={d.id}
                className={styles.listItem}
                role="button"
                tabIndex={0}
                onClick={() => openDraft(d)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openDraft(d);
                  }
                }}
                style={{ cursor: "pointer" }}
              >
                <div>
                  <p className={styles.itemTitle}>{d.title}</p>
                  <p className={styles.itemMeta}>{d.snippet}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span className={styles.itemMeta}>{formatDate(d.updatedAt)}</span>
                  <button
                    type="button"
                    className={styles.iconBtn}
                    aria-label="Delete draft"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeDraft(d.id);
                    }}
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </AccountShell>
  );
}
