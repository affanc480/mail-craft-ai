// "use client";

// import UserPortalMenu from "./UserPortalMenu";
// import Link from "next/link";
// import Image from "next/image";
// import { useEffect, useState } from "react";
// import { usePathname } from "next/navigation";
// import styles from "./Navbar.module.css";
// import logoMark from "@/public/logo-mark.png";
// import { isLoggedIn, onAuthChange } from "@/lib/auth";

// const NAV_LINKS = [
//   { href: "/", label: "Home" },
//   { href: "/about", label: "About Us" },
//   { href: "/faq", label: "FAQ" },
//   { href: "/contact", label: "Contact" },
//   // { href: "/terms", label: "Terms" },
// ];

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [loggedIn, setLoggedIn] = useState(false);
//   const pathname = usePathname();

//   // Same (temporary, localStorage-based) session check used by
//   // UserPortalMenu — keeps the header CTA in sync with auth state so a
//   // signed-in visitor isn't shown a redundant "Login" button.
//   useEffect(() => {
//     setLoggedIn(isLoggedIn());
//   }, [pathname]);

//   useEffect(() => onAuthChange(() => setLoggedIn(isLoggedIn())), []);

//   return (
//     <header className={styles.header}>
//       <div className={styles.inner}>
//         <Link href="/" className={styles.brand} aria-label="MailCraft AI home">
//           <span className={styles.logoMark} aria-hidden="true">
//             <Image src={logoMark} alt="" fill sizes="34px" priority />
//           </span>
//           <span className={styles.brandName}>MailCraft AI</span>
//         </Link>

//         <nav className={styles.nav} aria-label="Primary">
//           {NAV_LINKS.map((link) => (
//             <Link key={link.href} href={link.href} className={styles.navLink}>
//               {link.label}
//             </Link>
//           ))}
//         </nav>

//         <div className={styles.actions}>
//           {loggedIn && (
//             <>
//               {/* <Link
//                 href="/notifications"
//                 className={styles.iconButton}
//                 aria-label="Notifications"
//               >
//                 <span className="material-symbols-outlined" aria-hidden="true">
//                   notifications
//                 </span>
//               </Link> */}

//               {/* CONNECTED USER MENU COMPONENT */}
//               <UserPortalMenu />
//             </>
//           )}

//           {!loggedIn && (
//             <Link href="/login" className={styles.ctaButton}>
//               Login
//             </Link>
//           )}

//           <button
//             type="button"
//             className={styles.menuToggle}
//             aria-label="Toggle menu"
//             aria-expanded={menuOpen}
//             onClick={() => setMenuOpen((open) => !open)}
//           >
//             <span className="material-symbols-outlined" aria-hidden="true">
//               {menuOpen ? "close" : "menu"}
//             </span>
//           </button>
//         </div>
//       </div>

//       {menuOpen && (
//         <nav className={styles.mobileNav} aria-label="Mobile">
//           {NAV_LINKS.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className={styles.mobileNavLink}
//               onClick={() => setMenuOpen(false)}
//             >
//               {link.label}
//             </Link>
//           ))}
//         </nav>
//       )}
//     </header>
//   );
// }

"use client";

import UserPortalMenu from "./UserPortalMenu";
import ToolsMenu from "./ToolsMenu";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";
import logoMark from "@/public/logo-mark.png";
import { isLoggedIn, onAuthChange } from "@/lib/auth";
import { isAdminLoggedIn, onAdminAuthChange } from "@/lib/admin-auth";
import { TOOLS } from "@/lib/tools-nav";

// "Tools" is rendered separately (it opens a dropdown), so it isn't part
// of this flat list — it's inserted right after Home in both the desktop
// and mobile nav markup below.
const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  // Tracked separately so the mobile menu's bottom buttons can point an
  // admin-only visitor (no regular user session) at the Admin Portal
  // instead of the user Dashboard/Profile, which don't apply to them.
  const [adminOnly, setAdminOnly] = useState(false);
  const pathname = usePathname();

  function refresh() {
    const userIn = isLoggedIn();
    const adminIn = isAdminLoggedIn();
    setLoggedIn(userIn || adminIn);
    setAdminOnly(!userIn && adminIn);
  }

  useEffect(refresh, [pathname]);

  useEffect(() => {
    const offAuth = onAuthChange(refresh);
    const offAdminAuth = onAdminAuthChange(refresh);
    return () => {
      offAuth();
      offAdminAuth();
    };
  }, []);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        {/* Logo */}
        <Link href="/" className={styles.brand} aria-label="MailCraft AI home">
          <span className={styles.logoMark} aria-hidden="true">
            <Image src={logoMark} alt="" fill sizes="34px" priority />
          </span>
          <span className={styles.brandName}>MailCraft AI</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav} aria-label="Primary">
          <Link href="/" className={styles.navLink}>
            Home
          </Link>

          <ToolsMenu />

          {NAV_LINKS.slice(1).map((link) => (
            <Link key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className={styles.actions}>

          {/* Desktop Only */}
          <div className={styles.desktopOnly}>
            {loggedIn ? (
              <UserPortalMenu />
            ) : (
              <Link href="/login" className={styles.ctaButton}>
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className={styles.menuToggle}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="material-symbols-outlined">
              {menuOpen ? "close" : "menu"}
            </span>
          </button>

        </div>
      </div>

      {menuOpen && (
        <nav className={styles.mobileNav} aria-label="Mobile">
          <Link
            href="/"
            className={styles.mobileNavLink}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>

          <button
            type="button"
            className={styles.mobileToolsToggle}
            aria-expanded={toolsOpen}
            onClick={() => setToolsOpen((open) => !open)}
          >
            Tools
            <span
              className={`material-symbols-outlined ${styles.mobileToolsChevron} ${
                toolsOpen ? styles.mobileToolsChevronOpen : ""
              }`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>

          {toolsOpen && (
            <div className={styles.mobileToolsPanel}>
              {TOOLS.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className={styles.mobileToolLink}
                  onClick={() => {
                    setMenuOpen(false);
                    setToolsOpen(false);
                  }}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {tool.icon}
                  </span>
                  <span>
                    <span className={styles.mobileToolTitle}>{tool.title}</span>
                    <span className={styles.mobileToolDescription}>{tool.description}</span>
                  </span>
                </Link>
              ))}
            </div>
          )}

          {NAV_LINKS.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.mobileNavLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}

          <hr className={styles.mobileDivider} />

          {!loggedIn ? (
            <>
              <Link
                href="/login"
                className={styles.mobileButton}
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>

              <Link
                href="/signup"
                className={styles.mobileButtonOutline}
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </Link>
            </>
          ) : adminOnly ? (
            <Link
              href="/admin/dashboard"
              className={styles.mobileButton}
              onClick={() => setMenuOpen(false)}
            >
              Admin Portal
            </Link>
          ) : (
            <>
              <Link
                href="/dashboard"
                className={styles.mobileButton}
                onClick={() => setMenuOpen(false)}
              >
                Dashboard
              </Link>

              <Link
                href="/profile"
                className={styles.mobileButtonOutline}
                onClick={() => setMenuOpen(false)}
              >
                Profile
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}