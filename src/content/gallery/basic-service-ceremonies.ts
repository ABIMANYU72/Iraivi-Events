import { basicGallery, galleryAltPrefix, milestoneWorks } from "@/content/milestone/gallery";
import { defineAlbum } from "@/lib/media/schemas";
import { hasManifestImage } from "@/lib/milestoneImages";
import { en, t } from "@/lib/utils";

/**
 * The Zone 2 "Basic" photos, as an album. The photos and captions are the ones already on the Our
 * Works tabs (src/content/milestone/gallery.ts and public/images/milestone/gallery/basic), so
 * nothing is published twice and the tabs are unchanged. Captions exist for more pictures than
 * there are files; only the pictures that are really on disk are listed.
 */
export default defineAlbum({
  slug: "basic-service-ceremonies",
  zone: "milestone",
  title: milestoneWorks.tabs.basic,
  eventType: en("60th, 70th & 80th wedding ceremony"),
  summary: milestoneWorks.tabIntros.basic,
  folder: "images/milestone/gallery/basic",
  captions: Object.fromEntries(
    basicGallery
      .filter((entry) => hasManifestImage(entry.file))
      .map((entry) => [
        entry.file.replace(/^gallery\/basic\//, ""),
        {
          caption: entry.caption,
          alt: en(`${t(galleryAltPrefix.basic)}: ${t(entry.caption)}`),
        },
      ]),
  ),
  videos: [],
  // These photos are already public on the live site
  consentGiven: true,
  isSample: false,
});
