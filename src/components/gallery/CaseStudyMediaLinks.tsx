import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import type { CaseStudy } from "@/content/case-studies/types";
import { galleryCopy } from "@/content/gallery-copy";
import { isGalleryEnabled, isTestimonialsEnabled } from "@/config/navigation";
import { getAlbumForWork } from "@/lib/media/albums";
import { albumHref, testimonialsHref } from "@/lib/media/links";
import { getTestimonialForWork } from "@/lib/media/testimonials";
import { t } from "@/lib/utils";
import type { HrefZone } from "@/lib/zoneHref";
import styles from "./CaseStudyMediaLinks.module.css";

type CaseStudyMediaLinksProps = {
  /** The zone whose page this is: the testimonial link stays inside it */
  zone: HrefZone;
  study: Pick<CaseStudy, "slug" | "zone">;
};

/**
 * "View the full gallery" and "Read their testimonial" on a case study page. Each shows only when
 * an album or testimonial with this case study as its workSlug exists and is visible.
 */
export function CaseStudyMediaLinks({ zone, study }: CaseStudyMediaLinksProps) {
  const album = isGalleryEnabled() ? getAlbumForWork(study.zone, study.slug) : undefined;
  const testimonial = isTestimonialsEnabled()
    ? getTestimonialForWork(study.zone, study.slug)
    : undefined;
  if (!album && !testimonial) return null;
  return (
    <Section variant="ivory" narrow>
      <div className={styles.links} data-testid="case-study-media-links">
        {album ? (
          <Button href={albumHref(album)} variant="secondary" arrow>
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
