"use client";

import AuthGate from "./AuthGate";
import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "./DashboardHeader";
import styles from "./AccountShell.module.css";

// Shared layout for every logged-in account page: gates the route behind
// the mock session (see lib/auth.js), adds the left sidebar panel, and
// adds the dashboard's own header above the page content (the global site
// header/footer are hidden for these routes — see SiteChrome.jsx).
export default function AccountShell({ children }) {
  return (
    <AuthGate>
      <div className={styles.shell}>
        <DashboardSidebar />
        <div className={styles.content}>
          <DashboardHeader />
          <div className={styles.contentInner}>{children}</div>
        </div>
      </div>
    </AuthGate>
  );
}
