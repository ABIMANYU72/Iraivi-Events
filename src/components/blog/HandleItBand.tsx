import { contact, telHref, whatsappHref } from "@/config/contact";
import styles from "./HandleItBand.module.css";

/** "Don't want to do all this? We handle it." call to action. */
export function HandleItBand({ message }: { message: string }) {
  return (
    <section className={styles.band} aria-labelledby="handle-it-title" data-section="handle-it">
      <h2 id="handle-it-title" className={styles.title}>
        Don&apos;t want to do all this? We handle it.
      </h2>
      <p className={styles.text}>
        Speak with Iraivi Events about your ceremony date, guest count and arrangements.
      </p>
      <div className={styles.actions}>
        <a href={whatsappHref(message)} className={styles.primary}>
          WhatsApp Iraivi Events
        </a>
        <a href={telHref} className={styles.secondary}>
          Call {contact.phoneDisplay}
        </a>
      </div>
    </section>
  );
}
