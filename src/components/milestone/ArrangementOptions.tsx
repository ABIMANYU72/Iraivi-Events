import { SectionHeader } from "@/components/sections/SectionHeader";
import { Section, type SectionVariant } from "@/components/ui/Section";
import { milestone } from "@/config/milestone";
import {
  guestOptions,
  inclusions,
  kaalamOptions,
  packageCopy,
  packageDetails,
  serviceLevels,
} from "@/content/milestone/packages";
import { getPricingLine } from "@/lib/pricing";
import { t } from "@/lib/utils";
import { PackageSelector } from "./PackageSelector";

type ArrangementOptionsProps = {
  variant?: SectionVariant;
  /** Heading element level; the Services page nests it under its ceremony sections */
  id?: string;
  /** Overrides the default heading text */
  heading?: string;
  /** Section ID from docs/Content.md, for example "z2.home.arrangements" */
  section?: string;
  /** The Services page gives the selector more room */
  wide?: boolean;
};

/** The "Ceremony Arrangement Options" section, shared by the home and services pages. */
export function ArrangementOptions({
  variant = "sandal",
  id = "arrangements-heading",
  heading,
  section,
  wide = false,
}: ArrangementOptionsProps) {
  const copy = packageCopy;
  const resolvedInclusions = Object.fromEntries(
    Object.entries(inclusions).map(([key, list]) => [key, (list ?? []).map((item) => t(item))]),
  );

  const resolvedDetails = Object.fromEntries(
    Object.entries(packageDetails).map(([key, list]) => [
      key,
      list.map((s) => ({ title: t(s.title), items: s.items.map((item) => t(item)) })),
    ]),
  );

  return (
    <Section variant={variant} labelledBy={id} dataSection={section}>
      <SectionHeader
        id={id}
        heading={heading ?? t(copy.heading)}
        subheading={t(copy.subheading)}
        ornament
      />
      <PackageSelector
        wide={wide}
        guests={guestOptions.map((o) => ({
          id: o.id,
          label: t(o.label),
          guestCount: o.guestCount,
        }))}
        kaalam={kaalamOptions.map((o) => ({ id: o.id, label: t(o.label) }))}
        services={serviceLevels.map((o) => ({ id: o.id, label: t(o.label) }))}
        groupLabels={{
          guests: t(copy.groupLabels.guests),
          kaalam: t(copy.groupLabels.kaalam),
          service: t(copy.groupLabels.service),
        }}
        summaryTemplate={copy.summaryTemplate}
        pricingLine={
          milestone.pricing.display === "from" ? getPricingLine(milestone.pricing) : undefined
        }
        resultHeading={t(copy.resultHeading)}
        resultBody={t(copy.resultBody)}
        buttonLabel={t(copy.button)}
        footnote={t(copy.footnote)}
        details={resolvedDetails}
        inclusions={resolvedInclusions}
        inclusionsHeading={t(copy.inclusionsHeading)}
      />
    </Section>
  );
}
