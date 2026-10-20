"use client";

import "@/styles/globals.css";
import { ErrorPanel } from "@/components/layout/ErrorPanel";
import { Button } from "@/components/ui/Button";
import { errorContent } from "@/content/main/errors";
import { t } from "@/lib/utils";

/** Replaces the root layout when it fails, so it renders its own html and body. */
export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" data-zone="main">
      <body>
        <ErrorPanel title={t(errorContent.error.title)} text={t(errorContent.error.text)}>
          <Button variant="secondary" onClick={reset}>
            {t(errorContent.error.retryButton)}
          </Button>
        </ErrorPanel>
      </body>
    </html>
  );
}
