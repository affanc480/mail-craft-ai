"use client";

// ---------------------------------------------------------------------------
// TEMPORARY client-side auth stand-in.
// There is no database/backend connected yet, so this uses localStorage to
// simulate a logged-in session. Swap this out once real auth (NextAuth,
// Supabase, your own API, etc.) is wired up — every function below is the
// seam to replace.
// ---------------------------------------------------------------------------

const SESSION_KEY = "eh_session";
const USERS_KEY = "eh_users";
const AUTH_EVENT = "eh-auth-change";

// Components (like the Navbar's account icon) that persist across client-side
// navigation only read localStorage once on mount, so they'd otherwise miss
// a login/logout that happens on another page. This event lets them react
// immediately instead of needing a full page reload.
function notifyAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_EVENT));
  }
}

export function onAuthChange(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(AUTH_EVENT, callback);
  return () => window.removeEventListener(AUTH_EVENT, callback);
}

function safeParse(json, fallback) {
  try {
    return JSON.parse(json) ?? fallback;
  } catch {
    return fallback;
  }
}

export function getUsers() {
  if (typeof window === "undefined") return [];
  return safeParse(localStorage.getItem(USERS_KEY), []);
}

export function getSession() {
  if (typeof window === "undefined") return null;
  return safeParse(localStorage.getItem(SESSION_KEY), null);
}

export function isLoggedIn() {
  return !!getSession();
}

export function signup({ name, email, password }) {
  const users = getUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    throw new Error("An account with this email already exists.");
  }
  const user = { name, email, password, credits: 5, plan: "Free" };
  localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ name: user.name, email: user.email, plan: user.plan })
  );
  notifyAuthChange();
  return user;
}

// No backend yet: login only checks localStorage for a matching mock
// account. If none exists, it still lets the demo proceed as a guest user
// so the flow can be reviewed end-to-end.
export function login({ email, password }) {
  const users = getUsers();
  const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (match && match.password !== password) {
    throw new Error("Incorrect password.");
  }

  const session = match
    ? { name: match.name, email: match.email, plan: match.plan }
    : { name: email.split("@")[0], email, plan: "Free" };

  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  notifyAuthChange();
  return session;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
  notifyAuthChange();
}

// ---------------------------------------------------------------------------
// Mock "forgot password" flow: no email service or backend yet, so this
// just remembers which email is mid-reset in sessionStorage and lets any
// fully-entered code through verify-otp. Replace with a real API + email
// provider later.
// ---------------------------------------------------------------------------

const RESET_KEY = "eh_reset_email";

export function requestPasswordReset(email) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(RESET_KEY, email);
}

export function getResetEmail() {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem(RESET_KEY) || "";
}

export function clearResetEmail() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(RESET_KEY);
}

export function resetPassword(newPassword) {
  const email = getResetEmail();
  const users = getUsers();
  const idx = users.findIndex((u) => u.email.toLowerCase() === email.toLowerCase());
  if (idx !== -1) {
    users[idx].password = newPassword;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
  clearResetEmail();
}
