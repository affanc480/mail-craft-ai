"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./AnimateIn.module.css";

/**
 * Wraps children and animates them into place the first time they scroll
 * into view. `direction` controls where the element enters from:
 * "up" (bottom -> position), "left", "right", or "down".
 */
export default function AnimateIn({
  children,
  direction = "up",
  delay = 0,
  as: Tag = "div",
  className = "",
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const classes = [
    styles.animate,
    styles[direction] || styles.up,
    visible ? styles.visible : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={classes} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
