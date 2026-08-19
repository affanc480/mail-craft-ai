"use client";

import AdminAuthGate from "./AdminAuthGate";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
// Reuses the exact same stylesheet as AccountShell so the sticky-sidebar /
// scrolling-content-area behaviour is pixel-identical to the user side.
import styles from "./AccountShell.module.css";

// Shared layout for every admin page: gates the route behind the mock
// admin session, adds the sticky admin sidebar, and adds the admin header
// above the page content. The global site Navbar/Footer are hidden for
// /admin routes — see SiteChrome.jsx.
export default function AdminShell({ children }) {
  return (
    <AdminAuthGate>
      <div className={styles.shell}>
        <AdminSidebar />
        <div className={styles.content}>
          <AdminHeader />
          <div className={styles.contentInner}>{children}</div>
        </div>
      </div>
    </AdminAuthGate>
  );
}
