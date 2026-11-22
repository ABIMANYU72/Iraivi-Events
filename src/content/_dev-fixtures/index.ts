/**
 * DEV FIXTURE content: fake gallery items and testimonials with placeholder pictures and fake
 * YouTube IDs, so the gallery and testimonial pages can be built, tested and photographed before
 * real content exists. It is loaded only in development with SHOW_DEV_FIXTURES=true, is never in the
 * sitemap and never ships in a production build. Nothing here is real: no names, places, quotes or
 * videos. The fake IDs are never requested from YouTube until a player is clicked, and the tests
 * stub that.
 */
import type { ResolvedVideo } from "@/lib/media/covers";
import type { ServiceItem } from "@/lib/media/gallery";
import type { ResolvedTestimonial } from "@/lib/media/testimonials";
import type { MediaImage } from "@/lib/media/manifest";
import type { MediaZone } from "@/lib/media/schemas";

function image(label: string, index: number, width: number, height: number): MediaImage {
  return { src: `/dev-fixtures/${label}-${index}-${width}x${height}.svg`, width, height };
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

function photoItem(
  index: number,
  caption: string,
  size: [number, number],
  options: { level?: "Basic" | "Premium" } = {},
): ServiceItem {
  const picture = image("photo", index, size[0], size[1]);
  return {
    kind: "photo",
    key: `p:${picture.src}`,
    image: picture,
    alt: `DEV FIXTURE photo ${index}`,
    caption: `DEV FIXTURE ${caption}`,
    ...(options.level ? { level: options.level } : {}),
    sample: false,
    fixture: true,
  };
}

function videoItem(resolved: ResolvedVideo, caption: string): ServiceItem {
  return {
    kind: "video",
    key: `v:${resolved.id}`,
    video: resolved,
    title: resolved.title.en,
    caption,
    sample: false,
    fixture: true,
  };
}

const LANDSCAPE: [number, number] = [1200, 800];
const SQUARE: [number, number] = [1000, 1000];
const TALL: [number, number] = [800, 1200];
const WIDE: [number, number] = [1400, 800];

/**
 * Fixture items by "<zone>/<service-id>". Zone 3 has no real content, so every service gets a few
 * (one to five, so a lone slide, a pair and a longer loop can all be reviewed) and two services
 * have a video, one landscape and one portrait. Zone 2 gets a video in one service and a whole
 * service (Dining) that has no real pictures yet.
 */
export const fixtureServiceItems: Record<string, ServiceItem[]> = {
  "weddings/venue-and-hall": [
    photoItem(1, "venue entrance", LANDSCAPE),
    photoItem(2, "hall seating", TALL),
    photoItem(3, "stage view", WIDE),
    photoItem(4, "garden lawn", SQUARE),
    photoItem(5, "evening lights", LANDSCAPE),
  ],
  "weddings/decoration-and-stage": [
    photoItem(6, "stage flowers", LANDSCAPE),
    videoItem(
      video("fx-w-decor", "DEVFIXTUR21", "DEV FIXTURE stage walkthrough", {
        cover: true,
        duration: "1:20",
      }),
      "DEV FIXTURE stage walkthrough",
    ),
    photoItem(7, "mandap details", TALL),
    photoItem(8, "entrance arch", SQUARE),
  ],
  "weddings/catering": [
    photoItem(9, "buffet counter", LANDSCAPE),
    photoItem(10, "banana leaf meal", SQUARE),
    photoItem(11, "dessert table", WIDE),
  ],
  "weddings/photography-and-videography": [
    photoItem(12, "couple portrait", TALL),
    videoItem(
      video("fx-w-short", "DEVFIXTUR22", "DEV FIXTURE highlight short", {
        portrait: true,
        cover: true,
      }),
      "DEV FIXTURE highlight short",
    ),
    photoItem(13, "family group", LANDSCAPE),
    photoItem(14, "candid moment", SQUARE),
  ],
  "weddings/guest-welcome-and-stay": [
    photoItem(15, "welcome desk", LANDSCAPE),
    photoItem(16, "guest room", WIDE),
  ],
  "weddings/on-the-day-coordination": [photoItem(17, "coordination team", LANDSCAPE)],
  "milestone/pooja-and-rituals": [
    videoItem(
      video("fx-m-pooja", "DEVFIXTUR23", "DEV FIXTURE pooja video", {
        cover: true,
        duration: "2:35",
      }),
      "DEV FIXTURE pooja video",
    ),
  ],
  "milestone/dining": [
    photoItem(18, "dining hall", LANDSCAPE, { level: "Basic" }),
    photoItem(19, "traditional meal", SQUARE, { level: "Premium" }),
    photoItem(20, "family lunch", WIDE),
    videoItem(
      video("fx-m-dining", "DEVFIXTUR24", "DEV FIXTURE dining video", { portrait: true }),
      "DEV FIXTURE dining video",
    ),
  ],
};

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
    "80th wedding (Sathabhishekam)",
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
    "80th wedding (Sathabhishekam)",
    "2026-03",
    {
      photo: image("person", 1, 600, 600),
    },
  ),
  testimonial(
    "milestone",
    "dev-fixture-m-text",
    "DEV FIXTURE family C",
    "60th wedding (Shashtiabdapoorthi)",
    "2026-02",
    {
      story: STORY,
    },
  ),
  testimonial(
    "milestone",
    "dev-fixture-m-portrait",
    "DEV FIXTURE family D",
    "60th wedding (Shashtiabdapoorthi)",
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
