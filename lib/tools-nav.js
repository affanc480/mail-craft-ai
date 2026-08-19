// Single source of truth for the "Tools" nav dropdown so the desktop
// hover menu and the mobile expandable section never drift out of sync.

export const TOOLS = [
  {
    id: "email-humanization",
    href: "/tools/email-humanization",
    icon: "auto_awesome",
    title: "Email Humanization",
    description: "Makes AI generated emails sound natural and human",
  },
  {
    id: "email-generation",
    href: "/tools/email-generation",
    icon: "edit_note",
    title: "Email Generation",
    description: "Generates an email from a prompt/details",
  },
  {
    id: "email-insights",
    href: "/tools/email-insights",
    icon: "insights",
    title: "Email Insights",
    description: "Extracts important points, tasks, dates, requests, etc. from an email",
  },
  {
    id: "email-reply-assistant",
    href: "/tools/email-reply-assistant",
    icon: "reply",
    title: "Email Reply Assistant",
    description: "Generate clear, professional replies to incoming emails in seconds",
  },
  {
    id: "email-summarizer",
    href: "/tools/email-summarizer",
    icon: "summarize",
    title: "Email Summarizer",
    description: "Condenses long emails or threads into a short summary with the key points",
  },
  {
    id: "email-tone-changer",
    href: "/tools/email-tone-changer",
    icon: "tune",
    title: "Email Tone Changer",
    description: "Rewrites your email in a different tone — professional, friendly, formal, and more",
  },
  {
    id: "email-subject-generator",
    href: "/tools/email-subject-generator",
    icon: "title",
    title: "Email Subject Generator",
    description: "Generates several strong subject line options from your email body",
  },
  {
    id: "email-risk-detector",
    href: "/tools/email-risk-detector",
    icon: "gpp_maybe",
    title: "Email Risk Detector",
    description: "Flags risky commitments, promises, and phrasing before you hit send",
  },
  {
    id: "email-intent-detector",
    href: "/tools/email-intent-detector",
    icon: "psychology",
    title: "Email Intent Detector",
    description: "Identifies the primary intent, urgency, and expected action behind an email",
  },
  {
    id: "email-missing-info-checker",
    href: "/tools/email-missing-info-checker",
    icon: "fact_check",
    title: "Missing Information Checker",
    description: "Checks your draft for missing details before you send it, and suggests a fix",
  },
  {
    id: "email-negotiation-assistant",
    href: "/tools/email-negotiation-assistant",
    icon: "handshake",
    title: "Negotiation Assistant",
    description: "Helps you formulate a professional negotiation response for salary, price, and more",
  },
  {
    id: "email-question-extractor",
    href: "/tools/email-question-extractor",
    icon: "quiz",
    title: "Email Question Extractor",
    description: "Pulls out every question you need to answer from an incoming email",
  },
  {
    id: "email-recipient-simulator",
    href: "/tools/email-recipient-simulator",
    icon: "groups",
    title: "Recipient Simulator",
    description: "Shows how different recipients might read and react to the same email",
  },
  {
    id: "email-read-time-optimizer",
    href: "/tools/email-read-time-optimizer",
    icon: "schedule",
    title: "Read-Time Optimizer",
    description: "Estimates reading time and shows how much you can trim without losing meaning",
  },
];

// Looks up a tool's static definition (href/icon are never admin-editable —
// only title/description/enabled/order are). Used by lib/admin-data.js to
// merge admin overrides on top of these defaults.
export function getToolDefaults(id) {
  return TOOLS.find((t) => t.id === id) || null;
}
