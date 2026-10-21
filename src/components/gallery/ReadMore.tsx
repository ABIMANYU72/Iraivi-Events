"use client";

import { useId, useState } from "react";
import styles from "./ReadMore.module.css";

type ReadMoreProps = {
  story: string;
  labels: { more: string; less: string };
};

/** The longer story behind a "Read more" button. Closed it takes no room, so nothing jumps. */
export function ReadMore({ story, labels }: ReadMoreProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={styles.wrap}>
      <p id={id} className={styles.story} hidden={!open}>
        {story}
      </p>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? labels.less : labels.more}
      </button>
    </div>
  );
}
