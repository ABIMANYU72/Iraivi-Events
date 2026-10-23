import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import type { CaseStudy } from "@/content/case-studies/types";
import { galleryCopy } from "@/content/gallery-copy";
import { isGalleryEnabled, isTestimonialsEnabled } from "@/config/navigation";
import { galleryHasItems } from "@/lib/media/gallery";
import { GROUP_IDS, galleryHref, testimonialsHref } from "@/lib/media/links";
import { getTestimonialForWork } from "@/lib/media/testimonials";
import { t } from "@/lib/utils";
import type { HrefZone } from "@/lib/zoneHref";
import styles from "./CaseStudyMediaLinks.module.css";

type CaseStudyMediaLinksProps = {
  /** The zone whose page this is: both links stay inside it */
  zone: HrefZone;
  study: Pick<CaseStudy, "slug" | "zone">;
};

/**
 * "View the gallery" and "Read their testimonial" on a case study page. The gallery link shows
 * when the Gallery is on and the study's zone has at least one item to show (on Zone 1 it goes to
 * that zone's group); the testimonial link shows when a testimonial with this case study as its
 * workSlug exists and is visible.
 */
export function CaseStudyMediaLinks({ zone, study }: CaseStudyMediaLinksProps) {
  const gallery = isGalleryEnabled() && galleryHasItems(study.zone);
  const testimonial = isTestimonialsEnabled()
    ? getTestimonialForWork(study.zone, study.slug)
    : undefined;
  if (!gallery && !testimonial) return null;
  const galleryLink =
    zone === "main" ? `${galleryHref("main")}#${GROUP_IDS[study.zone]}` : galleryHref(zone);
  return (
    <Section variant="ivory" narrow>
      <div className={styles.links} data-testid="case-study-media-links">
        {gallery ? (
          <Button href={galleryLink} variant="secondary" arrow>
            {t(galleryCopy.caseStudy.gallery)}
          </Button>
        ) : null}
        {testimonial ? (
          <Button href={testimonialsHref(zone, testimonial.id)} variant="secondary" arrow>
            {t(galleryCopy.caseStudy.testimonial)}
          </Button>
        ) : null}
      </div>
    </Section>
  );
}
