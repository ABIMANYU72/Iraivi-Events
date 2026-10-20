import type { Metadata } from "next";
import Link from "next/link";
import { AboutBlock } from "@/components/milestone/AboutBlock";
import { ContactAside } from "@/components/milestone/ContactAside";
import { JsonLd } from "@/components/seo/JsonLd";
import { OtherServicesBlock } from "@/components/sections/OtherServicesBlock";
import { CtaBand } from "@/components/sections/CtaBand";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { ValuesGrid } from "@/components/sections/ValuesGrid";
import { WhyUs } from "@/components/sections/WhyUs";
import { Section } from "@/components/ui/Section";
import { StatsStrip } from "@/components/ui/StatsStrip";
import { MILESTONE_BASE, milestone } from "@/config/milestone";
import { getCrossZone } from "@/config/crossZone";
import { milestoneAboutPage as about } from "@/content/milestone/about";
import { milestoneEnquiry } from "@/content/milestone/enquiry";
import {
  milestoneAbout,
  milestoneCeremonies,
  milestoneHome,
  milestoneWhyUs,
} from "@/content/milestone/home";
import { buildMilestoneBreadcrumb } from "@/lib/jsonld/milestoneBreadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import styles from "./about.module.css";

export const metadata: Metadata = buildMetadata({
  title: about.seo.title,
  description: about.seo.description,
  path: `${MILESTONE_BASE}/aboutus`,
});

export default function MilestoneAboutPage() {
  const otherServices = getCrossZone("milestone").aboutBlock;
  return (
    <>
      <JsonLd
        data={buildMilestoneBreadcrumb([
          { name: about.seo.title, path: `${MILESTONE_BASE}/aboutus` },
        ])}
      />
      <Section variant="sandal" labelledBy="about-title" narrow>
        <SectionHeader id="about-title" level={1} ornament heading={t(about.title)} />
      </Section>

      <AboutBlock
        pointsLevel={2}
        tagline={t(milestoneAbout.tagline)}
        points={milestoneAbout.points.map((point) => ({
          title: t(point.title),
          text: t(point.text),
        }))}
        image={{ file: milestoneAbout.image.file, alt: t(milestoneAbout.image.alt) }}
        variant="ivory"
      />

      <Section variant="sandal" labelledBy="ceremonies-heading" narrow>
        <SectionHeader id="ceremonies-heading" ornament heading={t(about.ceremonies.heading)} />
        <p className={styles.center}>{t(about.ceremonies.text)}</p>
        <ul className={styles.links}>
          {milestoneCeremonies.map((ceremony) => (
            <li key={ceremony.id}>
              <Link href={zoneHref("milestone", `/services#${ceremony.id}`)}>
                {t(ceremony.title)} ({t(ceremony.tag)})
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ValuesGrid
        ornament
        id="values-heading"
        heading={t(about.values.heading)}
        variant="ivory"
        items={about.values.items.map((item) => ({ title: t(item.title), text: t(item.text) }))}
      />

      <WhyUs
        ornament
        heading={t(milestoneWhyUs.heading)}
        subheading={t(milestoneWhyUs.subheading)}
        variant="sandal"
        items={milestoneWhyUs.items.map((item) => ({
          icon: item.icon,
          title: t(item.title),
          text: t(item.text),
        }))}
      />

      {milestone.SHOW_TRUST_STATS ? (
        <Section variant="ivory">
          <div className={styles.stats}>
            <StatsStrip
              stats={milestone.stats.map((stat) => ({ ...stat }))}
              enabled={milestone.SHOW_TRUST_STATS}
            />
          </div>
        </Section>
      ) : null}

      {otherServices ? (
        <OtherServicesBlock
          variant="sandal"
          heading={t(otherServices.heading)}
          text={otherServices.text ? t(otherServices.text) : undefined}
          buttonLabel={t(otherServices.buttonLabel)}
          href={otherServices.href}
        />
      ) : null}

      <CtaBand
        ornament
        showGuestCount
        copy={milestoneEnquiry.copy}
        heading={t(about.cta.heading)}
        text={t(about.cta.text)}
        source={about.cta.source}
        eventTypeOptions={milestoneEnquiry.eventTypeOptions.map((option) => t(option))}
        aside={
          <ContactAside
            image={{
              file: milestoneHome.contact.image.file,
              alt: t(milestoneHome.contact.image.alt),
            }}
          />
        }
      />
    </>
  );
}
