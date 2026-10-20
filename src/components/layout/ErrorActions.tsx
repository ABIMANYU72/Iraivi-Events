import type { ReactNode } from "react";
import { telHref, whatsappHref } from "@/config/contact";
import { errorContent } from "@/content/main/errors";
import { Button } from "@/components/ui/Button";
import { t } from "@/lib/utils";
import styles from "./ErrorActions.module.css";

/** Call and WhatsApp buttons, shared by 404, error and global-error pages. */
export function ErrorActions({ children }: { children?: ReactNode }) {
  return (
    <div className={styles.actions}>
      {children}
      <Button href={telHref} variant="primary">
        {t(errorContent.callButton)}
      </Button>
      <Button href={whatsappHref()} variant="whatsapp">
        {t(errorContent.whatsappButton)}
      </Button>
    </div>
  );
}
