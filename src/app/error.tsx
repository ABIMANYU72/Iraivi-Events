"use client";

import { ErrorPanel } from "@/components/layout/ErrorPanel";
import { Button } from "@/components/ui/Button";
import { errorContent } from "@/content/main/errors";
import { t } from "@/lib/utils";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorPanel title={t(errorContent.error.title)} text={t(errorContent.error.text)}>
      <Button variant="secondary" onClick={reset}>
        {t(errorContent.error.retryButton)}
      </Button>
    </ErrorPanel>
  );
}
