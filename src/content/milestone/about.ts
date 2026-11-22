import { en } from "@/lib/utils";

export const milestoneAboutPage = {
  seo: {
    title: "About Iraivi Events",
    description:
      "Iraivi Events arranges Shashtiabdapoorthi, Bheema Ratha Shanthi and Sathabhishekam ceremonies at Thirukadaiyur, blending tradition with care.",
  },
  title: en("About Iraivi Events"),
  portrait: {
    file: "/images/milestone/about-portrait.webp",
    width: 900,
    height: 1350,
    alt: en(
      "A smiling member of the Iraivi Events team in a maroon shirt, arms folded, welcoming you",
    ),
  },
  story: {
    eyebrow: en("Our story"),
    heading: en("A small town, an old promise and one very big blessing"),
    lead: en(
      "Every family that comes to Thirukadaiyur comes with the same quiet hope: to stand before Lord Amirthaghateswarar once more, together, and say thank you for the years gone by.",
    ),
    chapters: [
      {
        title: en("The town that blesses long life"),
        text: [
          en(
            "Thirukadaiyur is not just another temple town. For centuries it has been known as the place where the Lord granted the young Markandeya a life beyond his years. That is why couples have walked through its gates for their 60th, 70th and 80th birthdays and wedding anniversaries, to be blessed again with health, harmony and many more years together.",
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
          en(
            "That family went home smiling, and told two more. Today the same promise carries us from the first phone call to the final aarti: the right priests, the right muhurtham, the right food and a gentle hand for every elder, with nothing hidden and nothing rushed.",
          ),
        ],
      },
      {
        title: en("What it means to us"),
        text: [
          en(
            "To us, you are never a booking. You are a couple who has walked beside each other for sixty, seventy or eighty years, and the children who want to say thank you. We treat your day the way we would treat our own parents'.",
          ),
          en(
            "A ceremony like this happens once in a lifetime. We would be honoured to be the people who make it unforgettable for you.",
          ),
        ],
      },
      {
        title: en("How a ceremony with us feels"),
        text: [
          en(
            "It begins with a phone call, and you will notice that we ask about your parents before we ask about the date. We listen to the customs of your family, your kuladeivam, your native place and what your mother has always dreamed of for this day.",
          ),
          en(
            "From that conversation we build the plan: the muhurtham, the priests, the hall, the stay, the meals, the flowers and the photographs. On the morning itself you will find that everything is already in place, and the only thing left for you to do is to sit beside your parents.",
          ),
        ],
      },
      {
        title: en("For the families who cannot be here"),
        text: [
          en(
            "Many of our families live in another city or another country and can only arrive a day or two before the ceremony. We take that seriously. We send you the plan, the photographs of the hall and the list of everything that will be done, and we stay in touch on WhatsApp until you land.",
          ),
          en(
            "When you reach Thirukadaiyur, the ceremony will be waiting for you. And when you go home, you take back an album of the day, a blessing and the quiet satisfaction of having done right by your parents.",
          ),
        ],
      },
    ],
  },
  promise: {
    heading: en("Our promise to every family"),
    items: [
      {
        title: en("Authentic rituals"),
        text: en("Learned priests, correct sankalpam and every ritual done as the scriptures ask."),
      },
      {
        title: en("Everything in one place"),
        text: en("Ceremony, stay, food, flowers and photography, looked after by one team."),
      },
      {
        title: en("Elders first"),
        text: en("Seating, meals and timings planned around the comfort of the couple."),
      },
      {
        title: en("Honest and clear"),
        text: en("You know the plan and the cost before you decide, with no surprises."),
      },
    ],
  },
  closing: {
    heading: en("Your parents have given you a lifetime. Give them this day."),
    text: en(
      "Dates at Thirukadaiyur fill up months ahead, especially on auspicious days. Tell us the date you have in mind and we will tell you honestly what is possible.",
    ),
    call: en("Call us to book your ceremony"),
    enquire: en("Send an enquiry"),
  },
  ceremonies: {
    heading: en("Our ceremonies"),
    text: en(
      "We arrange the 60th (Shashtiabdapoorthi), 70th (Bheema Ratha Shanthi) and 80th (Sathabhishekam) wedding ceremonies, planned around your family's traditions.",
    ),
  },
  values: {
    heading: en("What we stand for"),
    items: [
      {
        title: en("Respect"),
        text: en("For the couple being honoured and for your family's customs."),
      },
      {
        title: en("Comfort"),
        text: en("For elders and guests, from seating to meals."),
      },
      {
        title: en("Clarity"),
        text: en("You know the plan and the cost before you decide."),
      },
      {
        title: en("Presence"),
        text: en("We are with you through the ceremony."),
      },
    ],
  },
} as const;
