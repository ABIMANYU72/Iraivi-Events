import { MessageCircle, Phone } from "lucide-react";
import styles from "./StickyCallBar.module.css";

type StickyCallBarProps = {
  callLabel: string;
  callHref: string;
  whatsappLabel: string;
  whatsappHref: string;
};

/** Mobile-only bar. CSS hides it from 48rem up. */
export function StickyCallBar(props: StickyCallBarProps) {
  return (
    <div className={styles.bar} data-testid="sticky-call-bar">
      <a className={`${styles.action} ${styles.call}`} href={props.callHref}>
        <Phone aria-hidden="true" size={20} />
        {props.callLabel}
      </a>
      <a
        className={`${styles.action} ${styles.whatsapp}`}
        href={props.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle aria-hidden="true" size={20} />
        {props.whatsappLabel}
      </a>
    </div>
  );
}
