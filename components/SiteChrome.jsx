"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MaintenanceGate from "./MaintenanceGate";

// Routes that render their own AccountShell (sidebar + DashboardHeader).
// The global site Navbar/Footer are hidden on these so the account/
// dashboard area has a single, dedicated header instead of two.
const ACCOUNT_ROUTES = [
  "/dashboard",
  "/history",
  "/saved-drafts",
  "/usage",
  "/billing",
  "/notifications",
  "/profile",
  "/help",
];

// Admin Portal routes render their own AdminShell (AdminSidebar +
// AdminHeader). Same reasoning as ACCOUNT_ROUTES: no public Navbar/Footer
// inside the admin area, and no maintenance-mode block for admins.
const ADMIN_ROUTES = ["/admin"];

function matchesRoute(pathname, routes) {
  return routes.some((route) => pathname === route || pathname.startsWith(`${route}/`));
}

export default function SiteChrome({ children }) {
  const pathname = usePathname();
  const inAccountArea = matchesRoute(pathname, ACCOUNT_ROUTES);
  const inAdminArea = matchesRoute(pathname, ADMIN_ROUTES);

  if (inAccountArea || inAdminArea) {
    return <main>{children}</main>;
  }

  return (
    <>
      <Navbar />
      <main>
        <MaintenanceGate pathname={pathname}>{children}</MaintenanceGate>
      </main>
      <Footer />
    </>
  );
}
