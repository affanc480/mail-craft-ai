import RecipientSimulatorClient from "./RecipientSimulatorClient";

export const metadata = {
  title: "Recipient Simulator — See Your Email Through Their Eyes",
  description:
    "Paste your email and MailCraft AI shows how a client, an employee, and a manager might each interpret the same message.",
  alternates: {
    canonical: "/tools/email-recipient-simulator",
  },
  openGraph: {
    title: "Recipient Simulator | MailCraft AI",
    description: "Shows how different recipients might read and react to the same email.",
    url: "/tools/email-recipient-simulator",
    type: "website",
  },
};

export default function RecipientSimulatorPage() {
  return <RecipientSimulatorClient />;
}
