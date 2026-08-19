import ContactForm from "./ContactForm";
import AnimateIn from "@/components/AnimateIn";
import styles from "./contact.module.css";

export const metadata = {
  title: "Contact Us",
  description:
    "Questions, feedback, or need help with a draft? Contact the MailCraft AI team — we usually reply within one business day.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact MailCraft AI",
    description:
      "Questions, feedback, or need help with a draft? Get in touch with the MailCraft AI team.",
    url: "/contact",
    type: "website",
  },
};

const CHANNELS = [
  {
    icon: "mail",
    title: "Email us",
    detail: "support@mailcraftai.app",
  },
  {
    icon: "forum",
    title: "Live chat",
    detail: "Mon\u2013Fri, 9am\u20136pm EST",
  },
  {
    icon: "menu_book",
    title: "Help center",
    detail: "Guides, FAQs, and API docs",
  },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <AnimateIn direction="up" className={styles.header}>
          <span className={`material-symbols-outlined ${styles.headerIcon}`} aria-hidden="true">
            mail
          </span>
          <h1 className={styles.title}>Contact Us</h1>
          <p className={styles.subtitle}>
            Questions, feedback, or need help with a draft? We usually reply within one business day.
          </p>
        </AnimateIn>

        <div className={styles.grid}>
          <AnimateIn direction="left" delay={100}>
            <ContactForm />
          </AnimateIn>

          <div className={styles.sidebar}>
            {CHANNELS.map((channel, index) => (
              <AnimateIn
                key={channel.title}
                direction="right"
                delay={150 + index * 90}
                className={styles.channelCard}
              >
                <span className={`material-symbols-outlined ${styles.channelIcon}`} aria-hidden="true">
                  {channel.icon}
                </span>
                <div>
                  <p className={styles.channelTitle}>{channel.title}</p>
                  <p className={styles.channelDetail}>{channel.detail}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
