/**
 * DEV FIXTURE content: fake albums and testimonials with placeholder pictures and fake YouTube IDs,
 * so the gallery and testimonial pages can be built, tested and photographed before real content
 * exists. It is loaded only in development with SHOW_DEV_FIXTURES=true, is never in the sitemap and
 * never ships in a production build. Nothing here is real: no names, places, quotes or videos.
 * The fake IDs are never requested from YouTube until a player is clicked, and the tests stub that.
 */
import type { ResolvedVideo } from "@/lib/media/covers";
import type { ResolvedAlbum, ResolvedPhoto } from "@/lib/media/albums";
import type { ResolvedTestimonial } from "@/lib/media/testimonials";
import type { MediaImage } from "@/lib/media/manifest";
import type { MediaZone } from "@/lib/media/schemas";

const SIZES: Array<[number, number]> = [
  [1200, 800],
  [800, 1200],
  [1000, 1000],
  [1200, 900],
  [900, 1200],
  [1400, 800],
];

function image(label: string, index: number, width: number, height: number): MediaImage {
  return { src: `/dev-fixtures/${label}-${index}-${width}x${height}.svg`, width, height };
}

function photos(prefix: string, count: number): ResolvedPhoto[] {
  return Array.from({ length: count }, (_, i) => {
    const [width, height] = SIZES[i % SIZES.length]!;
    const picture = image("photo", i + 1, width, height);
    return {
      ...picture,
      file: `${prefix}-${String(i + 1).padStart(2, "0")}.svg`,
      alt: `DEV FIXTURE photo ${i + 1}`,
      caption: { en: `DEV FIXTURE caption ${i + 1}` },
    };
  });
}

function video(
  id: string,
  youtubeId: string,
  title: string,
  options: { portrait?: boolean; cover?: boolean; duration?: string } = {},
): ResolvedVideo {
  return {
    id,
    title: { en: title },
    youtubeId,
    portrait: options.portrait ?? false,
    ...(options.duration ? { duration: options.duration } : {}),
    ...(options.cover
      ? { cover: options.portrait ? image("portrait", 1, 720, 1280) : image("cover", 1, 1280, 720) }
      : {}),
    coverKind: options.cover ? "own" : "none",
  };
}

function album(
  zone: MediaZone,
  slug: string,
  title: string,
  eventType: string,
  date: string,
  photoCount: number,
  videos: ResolvedVideo[],
  workSlug?: string,
): ResolvedAlbum {
  const list = photos(slug, photoCount);
  return {
    slug,
    zone,
    title: { en: title },
    eventType: { en: eventType },
    summary: { en: "DEV FIXTURE album. Nothing here is real content." },
    date,
    ...(workSlug ? { workSlug } : {}),
    photos: list,
    videos,
    ...((list[0] ?? videos.find((v) => v.cover)?.cover)
      ? { cover: list[0] ?? videos.find((v) => v.cover)?.cover }
      : {}),
    consentGiven: true,
    isSample: false,
    fixture: true,
  };
}

export const fixtureAlbums: ResolvedAlbum[] = [
  // Zone 2. The work exists but is hidden there, so the "View the project" button stays away.
  album(
    "milestone",
    "dev-fixture-ceremony",
    "DEV FIXTURE ceremony album",
    "80th wedding (Sadabishekam)",
    "2026-04",
    14,
    [
      video("fx-landscape", "DEVFIXTUR01", "DEV FIXTURE landscape video", {
        cover: true,
        duration: "2:35",
      }),
      video("fx-portrait", "DEVFIXTUR02", "DEV FIXTURE portrait video", { portrait: true }),
    ],
    "sample-60th-wedding-ceremony",
  ),
  album(
    "milestone",
    "dev-fixture-photos-only",
    "DEV FIXTURE photos-only album",
    "60th wedding (Shashtiapthapoorthi)",
    "2026-02",
    6,
    [],
  ),
  // Zone 3. The sample work is visible there, so "View the project" shows.
  album(
    "weddings",
    "dev-fixture-wedding",
    "DEV FIXTURE wedding album",
    "Wedding",
    "2026-05",
    24,
    [
      video("fx-w-landscape", "DEVFIXTUR03", "DEV FIXTURE wedding video", {
        cover: true,
        duration: "4:10",
      }),
      video("fx-w-portrait", "DEVFIXTUR04", "DEV FIXTURE wedding short", {
        portrait: true,
        cover: true,
      }),
    ],
    "sample-family-wedding",
  ),
  album(
    "weddings",
    "dev-fixture-engagement",
    "DEV FIXTURE engagement album",
    "Engagement",
    "2026-03",
    9,
    [video("fx-e-video", "DEVFIXTUR05", "DEV FIXTURE engagement video", { duration: "1:48" })],
  ),
  album(
    "weddings",
    "dev-fixture-videos-only",
    "DEV FIXTURE videos-only album",
    "Reception",
    "2026-01",
    0,
    [video("fx-r-video", "DEVFIXTUR06", "DEV FIXTURE reception video", { cover: true })],
  ),
];

function testimonial(
  zone: MediaZone,
  id: string,
  name: string,
  eventType: string,
  date: string,
  extra: Partial<ResolvedTestimonial> = {},
): ResolvedTestimonial {
  return {
    id,
    zone,
    name: { en: name },
    eventType: { en: eventType },
    quote: { en: "DEV FIXTURE quote. This is placeholder text, not a real family's words." },
    date,
    consentGiven: true,
    isSample: false,
    fixture: true,
    ...extra,
  };
}

const STORY = {
  en: "DEV FIXTURE story. This longer placeholder text sits behind the Read more toggle so the card can be tested open and closed. It is not a real family's story.",
};

export const fixtureTestimonials: ResolvedTestimonial[] = [
  // Zone 2
  testimonial(
    "milestone",
    "dev-fixture-m-video",
    "DEV FIXTURE family A",
    "80th wedding (Sadabishekam)",
    "2026-04",
    {
      video: video("fx-t-1", "DEVFIXTUR11", "DEV FIXTURE testimonial video", {
        cover: true,
        duration: "1:12",
      }),
      place: { en: "DEV FIXTURE place" },
      story: STORY,
      workSlug: "sample-60th-wedding-ceremony",
    },
  ),
  testimonial(
    "milestone",
    "dev-fixture-m-photo",
    "DEV FIXTURE family B",
    "80th wedding (Sadabishekam)",
    "2026-03",
    {
      photo: image("person", 1, 600, 600),
    },
  ),
  testimonial(
    "milestone",
    "dev-fixture-m-text",
    "DEV FIXTURE family C",
    "60th wedding (Shashtiapthapoorthi)",
    "2026-02",
    {
      story: STORY,
    },
  ),
  testimonial(
    "milestone",
    "dev-fixture-m-portrait",
    "DEV FIXTURE family D",
    "60th wedding (Shashtiapthapoorthi)",
    "2026-01",
    {
      video: video("fx-t-2", "DEVFIXTUR12", "DEV FIXTURE portrait testimonial", { portrait: true }),
    },
  ),
  // Zone 3: eight, so "Show more" appears after six
  testimonial("weddings", "dev-fixture-w-video", "DEV FIXTURE family E", "Wedding", "2026-06", {
    video: video("fx-t-3", "DEVFIXTUR13", "DEV FIXTURE wedding testimonial", {
      cover: true,
      duration: "2:05",
    }),
    place: { en: "DEV FIXTURE place" },
    story: STORY,
    workSlug: "sample-family-wedding",
  }),
  testimonial(
    "weddings",
    "dev-fixture-w-portrait",
    "DEV FIXTURE family F",
    "Engagement",
    "2026-05",
    {
      video: video("fx-t-4", "DEVFIXTUR14", "DEV FIXTURE short testimonial", {
        portrait: true,
        cover: true,
      }),
    },
  ),
  testimonial("weddings", "dev-fixture-w-photo", "DEV FIXTURE family G", "Reception", "2026-04", {
    photo: image("person", 2, 600, 600),
  }),
  testimonial("weddings", "dev-fixture-w-text", "DEV FIXTURE family H", "Wedding", "2026-03", {
    story: STORY,
  }),
  testimonial("weddings", "dev-fixture-w-5", "DEV FIXTURE family I", "Wedding", "2026-02"),
  testimonial("weddings", "dev-fixture-w-6", "DEV FIXTURE family J", "Engagement", "2026-01"),
  testimonial("weddings", "dev-fixture-w-7", "DEV FIXTURE family K", "Reception", "2025-12"),
  testimonial("weddings", "dev-fixture-w-8", "DEV FIXTURE family L", "Wedding", "2025-11"),
];
