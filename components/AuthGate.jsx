"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isLoggedIn } from "@/lib/auth";

// Wrap any account-only page with this. There's no backend/database yet,
// so this checks the localStorage mock session from lib/auth.js and bounces
// signed-out visitors to /login before they ever see the page underneath.
export default function AuthGate({ children }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (isLoggedIn()) {
      setAllowed(true);
    } else {
      router.replace("/login");
    }
    setChecked(true);
  }, [router]);

  if (!checked || !allowed) return null;

  return children;
}
