import { Phone } from "lucide-react";
import { contact, telHref } from "@/config/contact";
import styles from "./ContactAside.module.css";

/** Phone and address shown beside the enquiry form on the maroon band. */
export function ContactAside() {
  return (
    <div className={styles.aside}>
      <p>
        <a href={telHref} className={styles.phone}>
          <Phone aria-hidden="true" size={22} />
          {contact.phoneDisplay}
        </a>
      </p>
      <address className={styles.address}>
        {contact.addressLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </address>
    </div>
  );
}
