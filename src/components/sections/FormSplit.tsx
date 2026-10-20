import type { ReactNode } from "react";
import styles from "./FormSplit.module.css";

type FormSplitProps = {
  /** Short helper text above the fields */
  helper?: string;
  form: ReactNode;
  /** The "What happens next" panel */
  aside?: ReactNode;
};

/** Form on one side and the "What happens next" panel on the other (stacked on small screens). */
export function FormSplit({ helper, form, aside }: FormSplitProps) {
  return (
    <div className={aside ? styles.split : styles.single}>
      <div className={styles.main}>
        {helper ? <p className={styles.helper}>{helper}</p> : null}
        {form}
      </div>
      {aside}
    </div>
  );
}
