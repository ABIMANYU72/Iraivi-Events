import type { Metadata } from "next";
import { ErrorPanel } from "@/components/layout/ErrorPanel";
import { Button } from "@/components/ui/Button";
import { errorContent } from "@/content/main/errors";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";

export const metadata: Metadata = {
  ...buildMetadata({ title: "Page not found", path: "/404", indexable: false }),
};

export default function NotFound() {
  return (
    <ErrorPanel title={t(errorContent.notFound.title)} text={t(errorContent.notFound.text)}>
      <Button href="/" variant="secondary">
        {t(errorContent.notFound.homeButton)}
      </Button>
    </ErrorPanel>
  );
}
