import Link from "next/link";
import styles from "./PlaceholderPage.module.css";

export default function PlaceholderPage({ title, description, icon = "construction" }) {
  return (
    <div className={styles.wrapper}>
      <span className={`material-symbols-outlined ${styles.icon}`} aria-hidden="true">
        {icon}
      </span>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      <Link href="/" className={styles.link}>
        &larr; Back to Draft Input
      </Link>
    </div>
  );
}
