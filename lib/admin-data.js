"use client";

// ---------------------------------------------------------------------------
// Mock data layer for the Admin Portal. No backend/database is connected
// yet, so "Manage Users" and "System Logs" are seeded once into
// localStorage and read/written from there. Swap every function below for
// a real API call once one exists — the shape of the data is the contract.
// ---------------------------------------------------------------------------

import { TOOLS, getToolDefaults } from "./tools-nav";

const USERS_KEY = "eh_admin_managed_users";
const LOGS_KEY = "eh_admin_system_logs";
const MAINTENANCE_KEY = "eh_maintenance_mode";
const PAGES_KEY = "eh_admin_site_pages";
const PACKAGES_KEY = "eh_admin_package_catalogs";
const TOOLS_CONFIG_KEY = "eh_admin_tools_config";
const DATA_EVENT = "eh-admin-data-change";

function notifyDataChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(DATA_EVENT));
  }
}

export function onAdminDataChange(callback) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(DATA_EVENT, callback);
  return () => window.removeEventListener(DATA_EVENT, callback);
}

function safeParse(json, fallback) {
  try {
    return JSON.parse(json) ?? fallback;
  } catch {
    return fallback;
  }
}

const SEED_USERS = [
  { id: "USR-1001", name: "Amelia Carter", email: "amelia.carter@nova.io", role: "User", status: "Active", createdDate: "2026-01-14", lastLogin: "2026-08-04" },
  { id: "USR-1002", name: "Marcus Webb", email: "marcus.webb@outreachly.com", role: "User", status: "Active", createdDate: "2026-01-22", lastLogin: "2026-08-05" },
  { id: "USR-1003", name: "Priya Nandakumar", email: "priya.n@brightfunnel.co", role: "Admin", status: "Active", createdDate: "2025-11-03", lastLogin: "2026-08-06" },
  { id: "USR-1004", name: "Daniel Osei", email: "d.osei@salesforge.dev", role: "User", status: "Inactive", createdDate: "2025-12-19", lastLogin: "2026-06-11" },
  { id: "USR-1005", name: "Lena Kowalski", email: "lena.kowalski@mailkit.app", role: "User", status: "Active", createdDate: "2026-02-08", lastLogin: "2026-08-03" },
  { id: "USR-1006", name: "Isabelle Fontaine", email: "isabelle.f@pipehero.com", role: "User", status: "Suspended", createdDate: "2026-03-01", lastLogin: "2026-07-19" },
  { id: "USR-1007", name: "Tomasz Nowak", email: "tomasz.n@leadloop.io", role: "User", status: "Active", createdDate: "2026-03-27", lastLogin: "2026-08-05" },
  { id: "USR-1008", name: "Grace Okafor", email: "grace.okafor@sendright.ai", role: "Admin", status: "Active", createdDate: "2025-10-15", lastLogin: "2026-08-06" },
  { id: "USR-1009", name: "Ravi Patel", email: "ravi.patel@coldpitch.co", role: "User", status: "Active", createdDate: "2026-04-10", lastLogin: "2026-07-30" },
  { id: "USR-1010", name: "Sofia Marchetti", email: "sofia.m@warmreach.com", role: "User", status: "Inactive", createdDate: "2026-04-29", lastLogin: "2026-05-22" },
  { id: "USR-1011", name: "Ethan Brooks", email: "ethan.brooks@replyrate.io", role: "User", status: "Active", createdDate: "2026-05-06", lastLogin: "2026-08-02" },
  { id: "USR-1012", name: "Nadia Rahman", email: "nadia.rahman@inboxwise.com", role: "User", status: "Active", createdDate: "2026-05-18", lastLogin: "2026-08-06" },
];

const SEED_LOGS = [
  { id: "LOG-01", date: "2026-08-06", time: "09:14:02", user: "grace.okafor@sendright.ai", action: "Admin login", ip: "102.89.23.14", status: "Success" },
  { id: "LOG-02", date: "2026-08-06", time: "08:52:41", user: "nadia.rahman@inboxwise.com", action: "Password changed", ip: "41.203.18.220", status: "Success" },
  { id: "LOG-03", date: "2026-08-05", time: "22:03:11", user: "isabelle.f@pipehero.com", action: "Failed login attempt", ip: "185.22.9.71", status: "Failed" },
  { id: "LOG-04", date: "2026-08-05", time: "19:41:37", user: "marcus.webb@outreachly.com", action: "Draft analyzed", ip: "70.114.6.201", status: "Success" },
  { id: "LOG-05", date: "2026-08-05", time: "14:12:09", user: "priya.n@brightfunnel.co", action: "User suspended: isabelle.f@pipehero.com", ip: "92.40.11.5", status: "Success" },
  { id: "LOG-06", date: "2026-08-04", time: "11:36:52", user: "amelia.carter@nova.io", action: "Account created", ip: "24.176.203.9", status: "Success" },
  { id: "LOG-07", date: "2026-08-04", time: "10:02:18", user: "system", action: "Maintenance mode disabled", ip: "—", status: "Success" },
  { id: "LOG-08", date: "2026-08-03", time: "23:58:44", user: "unknown", action: "Failed admin login attempt", ip: "203.0.113.44", status: "Failed" },
  { id: "LOG-09", date: "2026-08-03", time: "16:20:03", user: "lena.kowalski@mailkit.app", action: "Subscription upgraded", ip: "88.150.7.19", status: "Success" },
  { id: "LOG-10", date: "2026-08-02", time: "08:44:57", user: "ravi.patel@coldpitch.co", action: "Draft exported", ip: "134.209.11.6", status: "Success" },
];

// --- Site Content (Manage Pages) ----------------------------------------

const SEED_PAGES = [
  {
    id: "home",
    name: "Home",
    displayTitle: "MailCraft AI — Write Better Emails, Faster",
    content:
      "<h1>Write Better Emails, Faster</h1><p>MailCraft AI helps you draft, humanize, and polish outreach emails in seconds.</p>",
    updatedAt: "2026-07-28",
  },
  {
    id: "about",
    name: "About Us",
    displayTitle: "About MailCraft AI",
    content:
      "<h1>About MailCraft AI</h1><p>We're building the fastest way to turn a rough idea into an email worth sending.</p>",
    updatedAt: "2026-07-14",
  },
  {
    id: "faq",
    name: "FAQ",
    displayTitle: "Frequently Asked Questions",
    content:
      "<h1>Frequently Asked Questions</h1><p>Answers to the questions we hear most often from new users.</p>",
    updatedAt: "2026-06-30",
  },
  {
    id: "privacy",
    name: "Privacy Policy",
    displayTitle: "Privacy Policy",
    content:
      "<h1>Privacy Policy</h1><p>This page explains what data MailCraft AI collects and how it is used.</p>",
    updatedAt: "2026-05-02",
  },
  {
    id: "terms",
    name: "Terms of Service",
    displayTitle: "Terms of Service",
    content:
      "<h1>Terms of Service</h1><p>The terms that govern your use of MailCraft AI.</p>",
    updatedAt: "2026-05-02",
  },
  {
    id: "contact",
    name: "Contact",
    displayTitle: "Contact Us",
    content:
      "<h1>Contact Us</h1><p>Reach the MailCraft AI team — we usually reply within one business day.</p>",
    updatedAt: "2026-04-11",
  },
];

export function getSitePages() {
  if (typeof window === "undefined") return SEED_PAGES;
  return seedIfEmpty(PAGES_KEY, SEED_PAGES);
}

export function getSitePage(id) {
  return getSitePages().find((p) => p.id === id) || null;
}

export function saveSitePage(id, patch) {
  const pages = getSitePages().map((p) =>
    p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString().slice(0, 10) } : p
  );
  if (typeof window !== "undefined") {
    localStorage.setItem(PAGES_KEY, JSON.stringify(pages));
    notifyDataChange();
  }
  return pages;
}

// --- Packages (Dynamic subscription / pricing catalogs) -----------------

const SEED_PACKAGES = [
  {
    id: "PROD_MEMBERSHIP",
    name: "Membership Plans",
    visualOrder: 0,
    description: "Core subscription tiers available to every MailCraft AI user.",
    plans: [
      {
        id: "PLAN_FREE",
        tier: "Free",
        price: "0",
        period: "month",
        description: "Everything you need to try MailCraft AI.",
        features: ["5 email humanizations / month", "Basic AI Humanizer", "Community support"],
        featured: false,
      },
      {
        id: "PLAN_PRO",
        tier: "Pro",
        price: "19",
        period: "month",
        description: "For people sending outreach every day.",
        features: [
          "Unlimited humanizations",
          "Faster AI processing",
          "Premium models",
          "Full email history",
          "Priority support",
        ],
        featured: true,
      },
      {
        id: "PLAN_BUSINESS",
        tier: "Business",
        price: "49",
        period: "month",
        description: "Team accounts with usage analytics.",
        features: ["Everything in Pro", "Team accounts", "API access", "Usage analytics", "Dedicated support"],
        featured: false,
      },
    ],
  },
];

export function getPackageCatalogs() {
  if (typeof window === "undefined") return SEED_PACKAGES;
  return seedIfEmpty(PACKAGES_KEY, SEED_PACKAGES);
}

function savePackageCatalogs(catalogs) {
  if (typeof window === "undefined") return;
  localStorage.setItem(PACKAGES_KEY, JSON.stringify(catalogs));
  notifyDataChange();
}

export function addPackageCatalog() {
  const catalogs = getPackageCatalogs();
  const newCatalog = {
    id: `PROD_${Math.random().toString(36).slice(2, 11).toUpperCase()}`,
    name: "New Package",
    visualOrder: catalogs.length,
    description: "",
    plans: [],
  };
  savePackageCatalogs([...catalogs, newCatalog]);
  return newCatalog;
}

export function updatePackageCatalog(id, patch) {
  const catalogs = getPackageCatalogs().map((c) => (c.id === id ? { ...c, ...patch } : c));
  savePackageCatalogs(catalogs);
  return catalogs;
}

export function deletePackageCatalog(id) {
  const catalogs = getPackageCatalogs().filter((c) => c.id !== id);
  savePackageCatalogs(catalogs);
  return catalogs;
}

export function addPricingPlan(catalogId, plan) {
  const catalogs = getPackageCatalogs().map((c) => {
    if (c.id !== catalogId) return c;
    const newPlan = {
      id: `PLAN_${Math.random().toString(36).slice(2, 9).toUpperCase()}`,
      tier: "New Tier",
      price: "0",
      period: "month",
      description: "",
      features: [],
      featured: false,
      ...plan,
    };
    return { ...c, plans: [...c.plans, newPlan] };
  });
  savePackageCatalogs(catalogs);
  return catalogs;
}

export function updatePricingPlan(catalogId, planId, patch) {
  const catalogs = getPackageCatalogs().map((c) => {
    if (c.id !== catalogId) return c;
    return { ...c, plans: c.plans.map((p) => (p.id === planId ? { ...p, ...patch } : p)) };
  });
  savePackageCatalogs(catalogs);
  return catalogs;
}

export function deletePricingPlan(catalogId, planId) {
  const catalogs = getPackageCatalogs().map((c) => {
    if (c.id !== catalogId) return c;
    return { ...c, plans: c.plans.filter((p) => p.id !== planId) };
  });
  savePackageCatalogs(catalogs);
  return catalogs;
}

// --- AI Tools (per-tool availability, copy, and usage the user panel &
// public "Tools" menu both read from) ------------------------------------

// Realistic starter usage numbers so "Manage AI Tools" isn't empty on
// first visit — same seeding pattern as SEED_USERS / SEED_LOGS above.
const SEED_TOOL_USAGE = {
  "email-humanization": 4820,
  "email-generation": 2960,
  "email-insights": 1740,
  "email-reply-assistant": 2310,
  "email-summarizer": 3150,
  "email-tone-changer": 2040,
  "email-subject-generator": 1680,
  "email-risk-detector": 1290,
  "email-intent-detector": 990,
  "email-missing-info-checker": 860,
  "email-negotiation-assistant": 610,
  "email-question-extractor": 1420,
  "email-recipient-simulator": 540,
  "email-read-time-optimizer": 770,
};

const SEED_TOOLS_CONFIG = TOOLS.map((tool, index) => ({
  id: tool.id,
  enabled: true,
  title: tool.title,
  description: tool.description,
  order: index,
  usageCount: SEED_TOOL_USAGE[tool.id] ?? 0,
  updatedAt: "2026-07-28",
}));

export function getToolsConfig() {
  if (typeof window === "undefined") return SEED_TOOLS_CONFIG;
  return seedIfEmpty(TOOLS_CONFIG_KEY, SEED_TOOLS_CONFIG);
}

function saveToolsConfig(list) {
  if (typeof window === "undefined") return;
  localStorage.setItem(TOOLS_CONFIG_KEY, JSON.stringify(list));
  notifyDataChange();
}

export function updateToolConfig(id, patch) {
  const list = getToolsConfig().map((t) => (t.id === id ? { ...t, ...patch } : t));
  saveToolsConfig(list);
  return list;
}

export function toggleToolEnabled(id) {
  const current = getToolsConfig().find((t) => t.id === id);
  return updateToolConfig(id, { enabled: !(current?.enabled) });
}

// Swaps this tool's order with its neighbour so admins can control the
// sequence shown in the public "Tools" menu and the user sidebar.
export function moveToolConfig(id, direction) {
  const list = [...getToolsConfig()].sort((a, b) => a.order - b.order);
  const idx = list.findIndex((t) => t.id === id);
  const swapIdx = direction === "up" ? idx - 1 : idx + 1;
  if (idx === -1 || swapIdx < 0 || swapIdx >= list.length) return list;
  const a = list[idx];
  const b = list[swapIdx];
  const reordered = list.map((t) => {
    if (t.id === a.id) return { ...t, order: b.order };
    if (t.id === b.id) return { ...t, order: a.order };
    return t;
  });
  saveToolsConfig(reordered);
  return reordered;
}

export function resetToolConfig(id) {
  const base = getToolDefaults(id);
  if (!base) return getToolsConfig();
  return updateToolConfig(id, { title: base.title, description: base.description });
}

// Merges admin overrides on top of the static tool definitions (href/icon
// stay fixed) and returns only the enabled tools, in admin-defined order.
// This is what the public "Tools" nav menu and the logged-in user sidebar
// both read, so toggling/reordering/renaming a tool here reflects
// everywhere it's surfaced to users immediately.
export function getActiveTools() {
  return getToolsConfig()
    .filter((t) => t.enabled)
    .sort((a, b) => a.order - b.order)
    .map((t) => {
      const base = getToolDefaults(t.id) || {};
      return {
        id: t.id,
        href: base.href,
        icon: base.icon,
        title: t.title || base.title,
        description: t.description || base.description,
      };
    });
}

export function getToolsUsageSummary() {
  const list = getToolsConfig();
  return {
    totalTools: list.length,
    activeTools: list.filter((t) => t.enabled).length,
    totalUsage: list.reduce((sum, t) => sum + (t.usageCount || 0), 0),
  };
}

function seedIfEmpty(key, seed) {
  if (typeof window === "undefined") return seed;
  const existing = localStorage.getItem(key);
  if (existing) return safeParse(existing, seed);
  localStorage.setItem(key, JSON.stringify(seed));
  return seed;
}

export function getManagedUsers() {
  if (typeof window === "undefined") return SEED_USERS;
  return seedIfEmpty(USERS_KEY, SEED_USERS);
}

export function saveManagedUsers(users) {
  if (typeof window === "undefined") return;
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  notifyDataChange();
}

export function updateManagedUser(id, patch) {
  const users = getManagedUsers().map((u) => (u.id === id ? { ...u, ...patch } : u));
  saveManagedUsers(users);
  return users;
}

export function deleteManagedUser(id) {
  const users = getManagedUsers().filter((u) => u.id !== id);
  saveManagedUsers(users);
  return users;
}

export function addManagedUser(user) {
  const users = getManagedUsers();
  const nextId = `USR-${1000 + users.length + 1}`;
  const newUser = {
    id: nextId,
    status: "Active",
    role: "User",
    createdDate: new Date().toISOString().slice(0, 10),
    lastLogin: "—",
    ...user,
  };
  saveManagedUsers([newUser, ...users]);
  return newUser;
}

export function getSystemLogs() {
  if (typeof window === "undefined") return SEED_LOGS;
  return seedIfEmpty(LOGS_KEY, SEED_LOGS);
}

// --- Maintenance mode -------------------------------------------------

export function isMaintenanceMode() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(MAINTENANCE_KEY) === "1";
}

export function setMaintenanceMode(on) {
  if (typeof window === "undefined") return;
  localStorage.setItem(MAINTENANCE_KEY, on ? "1" : "0");
  notifyDataChange();
}

// --- Dashboard summary stats -------------------------------------------

export function getAdminDashboardStats() {
  const users = getManagedUsers();
  return {
    totalUsers: users.length,
    activeUsers: users.filter((u) => u.status === "Active").length,
    totalAdmins: users.filter((u) => u.role === "Admin").length,
    totalLogins: getSystemLogs().filter((l) => l.action.toLowerCase().includes("login") && l.status === "Success").length * 37 + 214,
  };
}
