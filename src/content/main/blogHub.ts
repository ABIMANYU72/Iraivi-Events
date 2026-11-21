import { en } from "@/lib/utils";

/** Copy for the main blog hub, which gathers the Milestone and Weddings guides in one place. */
export const blogHub = {
  seo: {
    title: "Blog: Wedding and Milestone Ceremony Guides",
    description:
      "Practical guides from Iraivi Events for weddings and for 60th, 70th and 80th marriage ceremonies in Mayiladuthurai and Thirukadaiyur.",
  },
  eyebrow: en("The Iraivi Events journal"),
  title: en("Guides for every celebration"),
  intro: en(
    "Plain, practical reading for families in Mayiladuthurai and Thirukadaiyur: weddings on one side, milestone ceremonies on the other. Pick a door, or search everything at once.",
  ),
  zones: {
    milestone: {
      label: "Milestone ceremonies",
      kicker: "60th, 70th and 80th",
      line: "Shashtiabdapoorthi, Bheema Ratha Shanthi and Sathabhishekam: ceremonies, temple stays and planning for elders.",
    },
    weddings: {
      label: "Weddings",
      kicker: "Planning and day-of",
      line: "Planners, venues, catering, budgets and the wedding-day schedule, step by step.",
    },
  },
  searchLabel: en("Search the guides"),
  searchPlaceholder: en("Try venue, budget, homam, catering..."),
  emptyState: en("New articles are coming soon."),
  noResults: en("No guides match that search. Try a shorter word or clear the filters."),
} as const;
