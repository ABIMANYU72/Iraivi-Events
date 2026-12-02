import type { Metadata } from "next";
import { originSite, type OriginSearchParams } from "@/app/originSite";
import { JsonLd } from "@/components/seo/JsonLd";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { contact, telHref } from "@/config/contact";
import { privacy } from "@/content/main/privacy";
import { buildBreadcrumbJsonLd } from "@/lib/jsonld/breadcrumb";
import { buildMetadata } from "@/lib/seo";
import { t } from "@/lib/utils";
import styles from "./privacy.module.css";

export const metadata: Metadata = buildMetadata({
  title: privacy.seo.title,
  description: privacy.seo.description,
  path: "/privacy-policy",
});

type PrivacyPolicyPageProps = { searchParams: OriginSearchParams };

/** The one Privacy Policy of all three sites. Its content is the same whichever site it came from. */
export default async function PrivacyPolicyPage({ searchParams }: PrivacyPolicyPageProps) {
  const { Layout } = await originSite(searchParams);

  return (
    <Layout>
      {/* Keeps the page's own colours inside another site's navbar and footer */}
      <div data-zone="main">
        <PrivacyContent />
      </div>
    </Layout>
  );
}

function PrivacyContent() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([{ name: privacy.seo.title, path: "/privacy-policy" }])}
      />
      <Section variant="ivory" labelledBy="privacy-title" narrow>
        <Heading level={1} id="privacy-title">
          {t(privacy.title)}
        </Heading>
        <p className={styles.summary}>{t(privacy.summary)}</p>
        <p className={styles.updated}>{t(privacy.lastUpdated)}</p>
        {privacy.sections.map((section) => (
          <section key={t(section.heading)}>
            <Heading level={2} size={3}>
              {t(section.heading)}
            </Heading>
            <p>{t(section.text)}</p>
          </section>
        ))}
        <section>
          <Heading level={2} size={3}>
            {t(privacy.contactHeading)}
          </Heading>
          <p>
            {t(privacy.phoneLabel)}: <a href={telHref}>{contact.phoneDisplay}</a>
            <br />
            {t(privacy.emailLabel)}: <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </section>
      </Section>
    </>
  );
}
