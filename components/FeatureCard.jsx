import styles from "./FeatureCard.module.css";

export default function FeatureCard({ icon, title, description }) {
  return (
    <div className={styles.card}>
      <span className={`material-symbols-outlined ${styles.icon}`} aria-hidden="true">
        {icon}
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
