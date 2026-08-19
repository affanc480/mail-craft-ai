"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./SplashScreen.module.css";

const DISPLAY_MS = 1400;
const FADE_MS = 450;

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Skip the splash on client-side route changes within the same
    // session — only show it once per page load/refresh.
    const seen = sessionStorage.getItem("eh-splash-seen");
    if (seen) {
      setVisible(false);
      return;
    }

    const fadeTimer = setTimeout(() => setFading(true), DISPLAY_MS);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("eh-splash-seen", "1");
    }, DISPLAY_MS + FADE_MS);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`${styles.overlay} ${fading ? styles.fadeOut : ""}`}
      role="presentation"
      aria-hidden="true"
    >
      <div className={styles.logoWrap}>
        <Image
          src="/logo.png"
          alt=""
          width={220}
          height={220}
          priority
          className={styles.logo}
        />
      </div>
    </div>
  );
}
