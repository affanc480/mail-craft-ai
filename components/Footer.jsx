import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";
import logoMark from "@/public/logo-mark.png";

const COMPANY_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

const LEGAL_LINKS = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  // { href: "/contact", label: "Contact" },
];

const CONTACT_STRIP = [
  { icon: "location_on", label: "Islamabad, Pakistan" },
  { icon: "call", label: "+92 312 3456789", href: "tel:+923123456789" },
  { icon: "mail", label: "info@mailcraftai.com", href: "mailto:info@mailcraftai.com" },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Top information strip */}
      <div className={styles.infoStrip}>
        <div className={styles.infoStripInner}>
          {CONTACT_STRIP.map((item) =>
            item.href ? (
              <Link key={item.label} href={item.href} className={styles.infoItem}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  {item.icon}
                </span>
                {item.label}
              </Link>
            ) : (
              <span key={item.label} className={styles.infoItem}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  {item.icon}
                </span>
                {item.label}
              </span>
            )
          )}
        </div>
      </div>

      <div className={styles.inner}>
        <div className={styles.brandColumn}>
          <div className={styles.brand}>
            <span className={styles.logoMark} aria-hidden="true">
              <Image src={logoMark} alt="" fill sizes="38px" />
            </span>
            <span className={styles.brandName}>MailCraft AI</span>
          </div>
          <p className={styles.tagline}>
            Check the tone of your cold outreach before you hit send. Get a Vibe
            Score, flagged sentences, and human-sounding rewrites in seconds.
          </p>
        </div>

        <div className={styles.linkColumn}>
          <h3 className={styles.linkHeading}>Company</h3>
          <ul className={styles.linkList}>
            {COMPANY_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.linkColumn}>
          <h3 className={styles.linkHeading}>Legal</h3>
          <ul className={styles.linkList}>
            {LEGAL_LINKS.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} MailCraft AI. All rights reserved.</p>
        <p className={styles.bottomTagline}>Write like a human, not a template.</p>
      </div>
    </footer>
  );
}
