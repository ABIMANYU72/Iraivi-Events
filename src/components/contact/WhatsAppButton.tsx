import { MessageCircle, Phone } from "lucide-react";
import styles from "./WhatsAppButton.module.css";

/** The WhatsApp call to action of the Contact page: a round badge and one word. */
export function WhatsAppButton({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-shine ${styles.button}`}
    >
      <span className={styles.badge} aria-hidden="true">
        <MessageCircle size={26} strokeWidth={2} />
        <Phone size={11} strokeWidth={0} fill="currentColor" className={styles.handset} />
      </span>
      <span className={styles.name}>{label}</span>
    </a>
  );
}
