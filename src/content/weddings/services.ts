import { en } from "@/lib/utils";

export const weddingsServices = {
  seo: {
    title: "Wedding Planning Services in Mayiladuthurai",
    description:
      "Engagement, wedding and reception planning in Mayiladuthurai and Thirukkadaiyur. Choose full planning, selected services or day-of coordination.",
  },
  title: en("Our Services"),
  intro: en(
    "Whether you want us to plan everything or help with a few things, we adapt to what your families need.",
  ),
  modes: {
    heading: en("How you can work with us"),
    items: [
      {
        title: en("Full wedding planning"),
        text: en(
          "We plan and coordinate the whole celebration with you, from the first meeting to the last day.",
        ),
      },
      {
        title: en("Selected services"),
        text: en(
          "Choose only the services you need, such as decoration, catering coordination or guest stay.",
        ),
      },
      {
        title: en("Day-of coordination"),
        text: en("You have made the plans. We manage the schedule and the details on the day."),
      },
    ],
  },
  arrangeHeading: en("What we can arrange"),
  planButton: en("Plan this"),
  note: {
    heading: en("Customs and timings"),
    text: en(
      "Your families' customs and your priest's timings guide the ceremony. We arrange everything around them.",
    ),
  },
  cta: {
    heading: en("Not sure what you need?"),
    text: en("Tell us about your plans and we will suggest how we can help."),
    source: "weddings-services",
  },
} as const;
