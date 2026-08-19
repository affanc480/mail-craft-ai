"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { isAdminLoggedIn } from "@/lib/admin-auth";

// Wrap any admin-only page with this. Mirrors AuthGate.jsx but checks the
// separate admin session namespace so a signed-in regular user is still
// bounced to the admin login tab.
export default function AdminAuthGate({ children }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    if (isAdminLoggedIn()) {
      setAllowed(true);
    } else {
      router.replace("/login?portal=admin");
    }
    setChecked(true);
  }, [router]);

  if (!checked || !allowed) return null;

  return children;
}
