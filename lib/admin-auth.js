"use client";

// ---------------------------------------------------------------------------
// TEMPORARY client-side admin auth stand-in — same pattern as lib/auth.js,
// kept as a separate localStorage namespace so an admin session never
// collides with (or grants) a regular user session. Swap this out once a
// real backend/admin API exists — every function below is the seam to
// replace.
// ---------------------------------------------------------------------------

const ADMIN_SESSION_KEY = "eh_admin_session";
const ADMIN_USERS_KEY = "eh_admin_users";
const ADMIN_AUTH_EVENT = "eh-admin-auth-change";

function notifyAdminAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(ADMIN_AUTH_EVENT));
  }
}

export function onAdminAuthChange(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(ADMIN_AUTH_EVENT, callback);
  return () => window.removeEventListener(ADMIN_AUTH_EVENT, callback);
}

function safeParse(json, fallback) {
  try {
    return JSON.parse(json) ?? fallback;
  } catch {
    return fallback;
  }
}

export function getAdminUsers() {
  if (typeof window === "undefined") return [];
  return safeParse(localStorage.getItem(ADMIN_USERS_KEY), []);
}

export function getAdminSession() {
  if (typeof window === "undefined") return null;
  return safeParse(localStorage.getItem(ADMIN_SESSION_KEY), null);
}

export function isAdminLoggedIn() {
  return !!getAdminSession();
}

export function adminSignup({ fullName, email, username, password }) {
  const admins = getAdminUsers();
  const exists = admins.some((a) => a.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    throw new Error("An admin account with this email already exists.");
  }
  const admin = { fullName, email, username, password, role: "Administrator" };
  localStorage.setItem(ADMIN_USERS_KEY, JSON.stringify([...admins, admin]));
  return admin;
}

// No backend yet: admin login checks localStorage for a matching mock
// admin account. If none exists, it still lets the demo proceed as a
// guest admin so the flow can be reviewed end-to-end.
export function adminLogin({ email, password, remember }) {
  const admins = getAdminUsers();
  const match = admins.find((a) => a.email.toLowerCase() === email.toLowerCase());

  if (match && match.password !== password) {
    throw new Error("Incorrect password.");
  }

  const session = match
    ? { fullName: match.fullName, email: match.email, username: match.username, role: "Administrator" }
    : { fullName: email.split("@")[0], email, username: email.split("@")[0], role: "Administrator" };

  localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
  if (typeof window !== "undefined") {
    window.localStorage.setItem("eh_admin_remember", remember ? "1" : "0");
  }
  notifyAdminAuthChange();
  return session;
}

export function adminLogout() {
  localStorage.removeItem(ADMIN_SESSION_KEY);
  notifyAdminAuthChange();
}
