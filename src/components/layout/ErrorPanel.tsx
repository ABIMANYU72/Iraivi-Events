import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { OrnamentDivider } from "@/components/ui/ornaments/OrnamentDivider";
import { ErrorActions } from "./ErrorActions";
import styles from "./ErrorPanel.module.css";

type ErrorPanelProps = { title: string; text: string; children?: ReactNode };

export function ErrorPanel({ title, text, children }: ErrorPanelProps) {
  return (
    <main id="main-content" className={styles.panel}>
      <Container narrow>
        <Heading level={1} align="center">
          {title}
        </Heading>
        <OrnamentDivider />
        <p className={styles.text}>{text}</p>
        <ErrorActions>{children}</ErrorActions>
      </Container>
    </main>
  );
}
