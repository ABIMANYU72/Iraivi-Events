import { ScallopBorder } from "@/components/graphics/ScallopBorder";
import { ManifestPicture } from "@/components/ui/ManifestPicture";
import { contact, telHref } from "@/config/contact";
import styles from "./ContactAside.module.css";

type ContactAsideProps = { image: { file: string; alt: string } };

/** Phone, address and picture shown beside the enquiry form on the maroon band. */
export function ContactAside({ image }: ContactAsideProps) {
  return (
    <div className={styles.aside}>
      <div className={styles.media}>
        <ScallopBorder aspectRatio="16 / 9">
          <ManifestPicture
            name={image.file}
            alt={image.alt}
            sizes="(min-width: 64rem) 30vw, 100vw"
          />
        </ScallopBorder>
      </div>
      <p>
        <a href={telHref} className={styles.phone}>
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
