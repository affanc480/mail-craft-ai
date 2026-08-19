import { Suspense } from "react";
import LoginClient from "./LoginClient";

export const metadata = {
  title: "Log In",
  description:
    "Log in to your MailCraft AI account to check your email drafts' tone, review your analysis history, and access saved rewrites.",
  alternates: {
    canonical: "/login",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <LoginClient />
    </Suspense>
  );
}
