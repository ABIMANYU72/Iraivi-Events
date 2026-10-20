import { en } from "@/lib/utils";

export const errorContent = {
  notFound: {
    title: en("Page not found"),
    text: en(
      "We could not find the page you were looking for. You can go back home, or call or WhatsApp us.",
    ),
    homeButton: en("Back to home"),
  },
  error: {
    title: en("Something went wrong"),
    text: en("Sorry, this page could not be shown. Please try again, or call or WhatsApp us."),
    retryButton: en("Try again"),
  },
  callButton: en("Call +91 99628 40408"),
  whatsappButton: en("WhatsApp us"),
} as const;
