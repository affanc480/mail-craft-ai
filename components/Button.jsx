import Link from "next/link";
import styles from "./Button.module.css";

/**
 * Reusable button. Renders a <button> unless `href` is passed, in which
 * case it renders a Next.js <Link> styled the same way.
 */
export default function Button({
  children,
  variant = "primary",
  icon = null,
  href,
  type = "button",
  disabled = false,
  fullWidthOnMobile = false,
  ...rest
}) {
  const className = [
    styles.button,
    styles[variant],
    fullWidthOnMobile ? styles.fullWidthOnMobile : "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <span className="material-symbols-outlined" aria-hidden="true">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={className} {...rest}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={className} disabled={disabled} {...rest}>
      {content}
    </button>
  );
}
