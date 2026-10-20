import { MessageCircle } from "lucide-react";
import styles from "./FloatingWhatsApp.module.css";

type FloatingWhatsAppProps = { href: string; label: string };

export function FloatingWhatsApp({ href, label }: FloatingWhatsAppProps) {
  return (
    <a
      className={styles.fab}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      <MessageCircle aria-hidden="true" size={28} />
    </a>
  );
}
