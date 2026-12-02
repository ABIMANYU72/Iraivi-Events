import { en, type LocalizedString } from "@/lib/utils";

export type StoryChapter = { title: LocalizedString; text: LocalizedString[] };

/** "Our story" on the About page. Edit the copy here; the section draws itself from this list. */
export const ourStory: {
  eyebrow: LocalizedString;
  heading: LocalizedString;
  intro: LocalizedString;
  chapters: StoryChapter[];
} = {
  eyebrow: en("Our story"),
  heading: en("A small town, an old promise and one very big blessing"),
  intro: en(
    "Every family that comes to us comes with the same quiet hope: to be together, to say thank you for the years gone by, and to receive a blessing.",
  ),
  chapters: [
    {
      title: en("The town that blesses long life"),
      text: [
        en(
          "Thirukadaiyur is not just another temple town. For centuries it has been known as the place where Lord Amirthaghateswarar granted the young Markandeya a life beyond his years. That is why couples have walked through its gates for their 60th, 70th and 80th birthdays and wedding anniversaries, to be blessed again with health, harmony and many more years together.",
        ),
        en(
          "The Shashtiabdapoorthi, Bheema Ratha Shanthi and Sathabhishekam rituals carried out here are not performed for show. They are a family's way of saying that a long marriage is the greatest celebration there is.",
        ),
      ],
    },
    {
      title: en("Where the idea came from"),
      text: [
        en(
          "We grew up in the shadow of this temple tower. Year after year we watched families arrive from Chennai, Bengaluru, Singapore and America with their parents' dream in their hands, and then spend the first two days searching for a priest, a hall, a cook and a place for everyone to stay.",
        ),
        en(
          "Children who had travelled thousands of miles to honour their parents were running around in the heat instead of sitting beside them. Elders who should have been resting were worrying about arrangements. It never felt right to us. A blessing should be received, not organised.",
        ),
      ],
    },
    {
      title: en("Why we began"),
      text: [
        en(
          "So we made a simple decision. We would take every worry on ourselves, so the family could take only the blessing. Iraivi Events began with one ceremony, one family and the promise that nothing would be left to chance.",
        ),
        en("That family went home smiling, and told two more."),
      ],
    },
    {
      title: en("How we grew"),
      text: [
        en(
          "We began with the 60th and 80th wedding ceremonies at Thirukadaiyur. Families asked us to plan the 70th as well, so we added it. Then the families who had trusted us with their parents' ceremonies asked us to plan their own weddings, and we said yes.",
        ),
        en(
          "Today we work from Mayiladuthurai and Thirukadaiyur, and the promise has not changed: the right priests, the right muhurtham, the right food and a gentle hand for every elder, with nothing hidden and nothing rushed.",
        ),
      ],
    },
    {
      title: en("What it means to us"),
      text: [
        en(
          "To us, you are never a booking. You are a family with something to celebrate, whether it is parents who have walked beside each other for sixty, seventy or eighty years, or two families coming together for a wedding. We treat your day the way we would treat our own family's.",
        ),
        en(
          "A celebration like this happens once in a lifetime. We would be honoured to be the people who make it unforgettable for you.",
        ),
      ],
    },
  ],
};
