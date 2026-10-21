import { galleryAltPrefix, milestoneWorks, premiumGallery } from "@/content/milestone/gallery";
import { defineAlbum } from "@/lib/media/schemas";
import { hasManifestImage } from "@/lib/milestoneImages";
import { en, t } from "@/lib/utils";

/**
 * The Zone 2 "Premium" photos, as an album. The photos and captions are the ones already on the Our
 * Works tabs (src/content/milestone/gallery.ts and public/images/milestone/gallery/premium), so
 * nothing is published twice and the tabs are unchanged. Captions exist for more pictures than
 * there are files; only the pictures that are really on disk are listed.
 */
export default defineAlbum({
  slug: "premium-service-ceremonies",
  zone: "milestone",
  title: milestoneWorks.tabs.premium,
  eventType: en("60th, 70th & 80th wedding ceremony"),
  summary: milestoneWorks.tabIntros.premium,
  folder: "images/milestone/gallery/premium",
  captions: Object.fromEntries(
    premiumGallery
      .filter((entry) => hasManifestImage(entry.file))
      .map((entry) => [
        entry.file.replace(/^gallery\/premium\//, ""),
        {
          caption: entry.caption,
          alt: en(`${t(galleryAltPrefix.premium)}: ${t(entry.caption)}`),
        },
      ]),
  ),
  videos: [],
  // These photos are already public on the live site
  consentGiven: true,
  isSample: false,
});
