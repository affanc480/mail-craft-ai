import SignupClient from "./SignupClient";

export const metadata = {
  title: "Sign Up Free",
  description:
    "Create a free MailCraft AI account to start checking your cold email tone, getting a Vibe Score, and generating human-sounding rewrites.",
  alternates: {
    canonical: "/signup",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Page() {
  return <SignupClient />;
}
