import { en } from "@/lib/utils";

export const errorContent = {
  notFound: {
    title: en("This page could not be found"),
    text: en(
      "The page may have moved. You can go back home, or call or WhatsApp us and we will help.",
    ),
    homeButton: en("Go to home"),
  },
  error: {
    title: en("Something went wrong"),
    text: en(
      "We are sorry. Please try again, or call or WhatsApp us and we will help you directly.",
    ),
    retryButton: en("Try again"),
  },
  callButton: en("Call us"),
  whatsappButton: en("WhatsApp us"),
} as const;
