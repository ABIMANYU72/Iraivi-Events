import styles from "./AnnouncementBar.module.css";

/** Slim bar above the header. Renders nothing when there is no text. */
export function AnnouncementBar({ text }: { text?: string }) {
  if (!text) return null;
  return (
    <div className={styles.bar} data-section="announcement">
      <p className={styles.text}>{text}</p>
    </div>
  );
}
