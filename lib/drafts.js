"use client";

// ---------------------------------------------------------------------------
// TEMPORARY client-side drafts store.
// There's no backend/database yet, so "Save Draft" and "Saved Drafts" /
// "Recent Drafts" are all backed by localStorage. Swap this out once a real
// API is wired up — every function below is the seam to replace.
// ---------------------------------------------------------------------------

const DRAFTS_KEY = "eh_saved_drafts";
const PENDING_DRAFT_KEY = "eh_pending_draft";
const DRAFTS_EVENT = "eh-drafts-change";

// A couple of realistic starter drafts so the Saved Drafts / Recent Drafts
// screens aren't empty on a first visit. These only get written once, the
// first time nothing exists in storage — after that, whatever the user
// actually saves (or deletes) is what's shown.
const SEED_DRAFTS = [
  {
    id: "seed-1",
    title: "Renewal reminder — Q3 contract",
    content:
      "Hi Jordan,\n\nWanted to flag that our current agreement renews at the end of the quarter. Before that happens, I'd love to grab 15 minutes to walk through how the team's been using the platform and see if the current plan still makes sense for where you're headed.\n\nLet me know a time that works and I'll send an invite.\n\nBest,\nAlex",
    tag: "Cold Outreach",
    score: null,
    updatedAt: Date.now() - 1000 * 60 * 60 * 26,
  },
  {
    id: "seed-2",
    title: "Intro email to new hire",
    content:
      "Hi Sam,\n\nWelcome aboard! Wanted to reach out before your first day and share a few things that'll help you hit the ground running — your laptop should already be provisioned, and I've added you to the onboarding calendar invite.\n\nLooking forward to working together!\n\nAlex",
    tag: "Internal Email",
    score: null,
    updatedAt: Date.now() - 1000 * 60 * 60 * 24 * 4,
  },
];

function notifyDraftsChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(DRAFTS_EVENT));
  }
}

export function onDraftsChange(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(DRAFTS_EVENT, callback);
  return () => window.removeEventListener(DRAFTS_EVENT, callback);
}

function safeParse(json, fallback) {
  try {
    const parsed = JSON.parse(json);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function readRaw() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(DRAFTS_KEY);
}

function writeAll(drafts) {
  if (typeof window === "undefined") return;
  localStorage.setItem(DRAFTS_KEY, JSON.stringify(drafts));
  notifyDraftsChange();
}

// Derives a short title + preview snippet from raw draft text so the caller
// doesn't have to. Uses the first non-empty line as the title (trimmed to a
// sane length) and the rest as the snippet.
function deriveTitleAndSnippet(content) {
  const lines = content.split("\n").map((l) => l.trim()).filter(Boolean);
  const firstLine = lines[0] || "Untitled draft";
  const title = firstLine.length > 60 ? `${firstLine.slice(0, 57)}...` : firstLine;
  const rest = lines.slice(1).join(" ") || firstLine;
  const snippet = rest.length > 140 ? `${rest.slice(0, 137)}...` : rest;
  return { title, snippet };
}

export function getDrafts() {
  if (typeof window === "undefined") return [];
  const raw = readRaw();
  if (raw === null) {
    // First run: seed with sample data so the UI isn't empty, without
    // clobbering anything a returning user has already saved/deleted.
    writeAll(SEED_DRAFTS);
    return [...SEED_DRAFTS].sort((a, b) => b.updatedAt - a.updatedAt);
  }
  const drafts = safeParse(raw, []);
  return [...drafts].sort((a, b) => b.updatedAt - a.updatedAt);
}

// Saves the current editor content as a new draft. Returns the created
// draft. Does not clear or otherwise touch the editor's own state — that's
// the caller's responsibility (and the Home page intentionally leaves the
// text in place after saving).
export function saveDraft(content) {
  const trimmed = (content || "").trim();
  if (!trimmed) return null;

  const { title, snippet } = deriveTitleAndSnippet(trimmed);
  const draft = {
    id: `draft-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    title,
    snippet,
    content: trimmed,
    tag: "Draft",
    score: null,
    updatedAt: Date.now(),
  };

  const existingRaw = readRaw();
  const existing = existingRaw === null ? SEED_DRAFTS : safeParse(existingRaw, []);
  writeAll([draft, ...existing]);
  return draft;
}

export function deleteDraft(id) {
  const existing = safeParse(readRaw(), []);
  writeAll(existing.filter((d) => d.id !== id));
}

// ---------------------------------------------------------------------------
// Hand-off used by "open this draft in the Humanizer": stash the full text
// in sessionStorage right before navigating to "/", where the editor reads
// (and clears) it on mount.
// ---------------------------------------------------------------------------

export function setPendingDraft(content) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(PENDING_DRAFT_KEY, content);
}

export function consumePendingDraft() {
  if (typeof window === "undefined") return "";
  const content = sessionStorage.getItem(PENDING_DRAFT_KEY) || "";
  if (content) sessionStorage.removeItem(PENDING_DRAFT_KEY);
  return content;
}
