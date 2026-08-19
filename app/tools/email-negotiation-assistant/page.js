import NegotiationAssistantClient from "./NegotiationAssistantClient";

export const metadata = {
  title: "Negotiation Assistant — Draft Professional Negotiation Emails",
  description:
    "Choose a negotiation type — salary, price, project scope, deadline, contract, refund, or payment terms — and MailCraft AI helps you formulate a professional response.",
  alternates: {
    canonical: "/tools/email-negotiation-assistant",
  },
  openGraph: {
    title: "Negotiation Assistant | MailCraft AI",
    description:
      "Helps you formulate a professional negotiation response for salary, price, and more.",
    url: "/tools/email-negotiation-assistant",
    type: "website",
  },
};

export default function NegotiationAssistantPage() {
  return <NegotiationAssistantClient />;
}
