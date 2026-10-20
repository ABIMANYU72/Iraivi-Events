import { en, type LocalizedString } from "@/lib/utils";

export type GalleryLevel = "basic" | "premium";

export type GalleryEntry = {
  id: string;
  level: GalleryLevel;
  /** File name inside public/images/milestone/, also the key in image-manifest.json */
  file: string;
  caption: LocalizedString;
};

const basicCaptions = [
  "Pooja Arrangement",
  "Prasadam Setup",
  "Altar Decoration",
  "Temple Gathering",
  "Function Hall",
  "Seating Arrangement",
  "Elephant Blessing",
  "Temple Procession",
  "Family Procession Ceremony",
  "Ritual Ceremony",
  "Main Function",
  "Blessed Couple",
  "Guest Room",
  "Clean Washroom",
  "Twin Bed Room",
  "Dining Hall",
  "Traditional Lunch",
  "Family Dining",
  "South Indian Meals",
];

const premiumCaptions = [
  "Welcome Decoration",
  "Lighted Entrance Path",
  "Grand Mandapam Setup",
  "Seating Area",
  "Decorated Function Hall",
  "Temple Pooja Arrangement",
  "Main Deity Decoration",
  "Homam Ceremony",
  "Special Pooja Items",
  "Family Procession",
  "Group Blessings",
  "Setup Area",
  "Abhishekam Ceremony",
  "Family Ritual Participation",
  "Traditional Music Program",
  "Family Group Photo",
  "Couple Portrait",
  "Family Portrait",
  "Premium Guest Room",
  "Clean Washroom Facility",
  "Twin Bed Room",
  "Guest Dining",
  "Traditional Lunch",
  "Family Meals",
  "Family Lunch",
];

const pad = (n: number) => String(n).padStart(2, "0");

function build(level: GalleryLevel, captions: string[]): GalleryEntry[] {
  return captions.map((caption, index) => ({
    id: `${level}-${pad(index + 1)}`,
    level,
    file: `gallery/${level}/${pad(index + 1)}.webp`,
    caption: en(caption),
  }));
}

export const basicGallery: GalleryEntry[] = build("basic", basicCaptions);
export const premiumGallery: GalleryEntry[] = build("premium", premiumCaptions);
export const gallery: GalleryEntry[] = [...basicGallery, ...premiumGallery];

/** Alt text prefix for each level; the caption is appended. */
export const galleryAltPrefix: Record<GalleryLevel, LocalizedString> = {
  basic: en("Basic service ceremony"),
  premium: en("Premium service ceremony"),
};

/** The five images shown in the home page gallery preview. */
export const galleryPreviewFiles = [
  "gal1.webp",
  "gal2.webp",
  "gal3.webp",
  "gal4.webp",
  "gal5.webp",
];

export const milestoneWorks = {
  seo: {
    title: "Our Works: Ceremony Photo Gallery",
    description:
      "Photos from Shashtiapthapoorthi and Sadabishekam ceremonies arranged by Iraivi Events at Thirukkadaiyur, with Basic and Premium services.",
  },
  title: en("Our Gallery"),
  intro: en(
    "A collection of beautiful moments from Shashtiapthapoorthi and Sadabishekam ceremonies we've arranged",
  ),
  tabsLabel: en("Ceremony photo galleries"),
  tabs: {
    basic: en("Basic Service Ceremonies"),
    premium: en("Premium Service Ceremonies"),
  },
  tabIntros: {
    basic: en("Seen in our Basic service ceremonies: pooja, procession, hall, rooms and meals."),
    premium: en(
      "Seen in our Premium service ceremonies: decoration, mandapam, homam, abhishekam, music and portraits.",
    ),
  },
  storiesHeading: en("Ceremony stories"),
  cta: {
    heading: en("Planning a ceremony for your parents?"),
    text: en("Tell us the date, guests and traditions, and we will send a personalised plan."),
    source: "milestone-ourworks",
  },
} as const;
