export const contact = {
  phoneDisplay: "+91 99628 40408",
  phoneTel: "+919962840408",
  whatsappNumber: "919962840408",
  whatsappLink: "https://wa.me/919962840408",
  whatsappDefaultMessage: "Hello Iraivi Events, I would like to know more about your services.",
  email: "atozthirukkadaiyur@gmail.com",
  addressLines: [
    "159-A, Pattamangala Street",
    "Next to TRENDS",
    "Mayiladuthurai",
    "Tamil Nadu, India",
  ],
  hours: "Monday to Sunday, 9:00 AM to 8:00 PM",
  // Structured form of `hours` for JSON-LD
  openingHoursSpec: {
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "20:00",
  },
  mapEmbedUrl:
    "https://www.google.com/maps?q=159-A+Pattamangala+Street,+Mayiladuthurai&output=embed",
  social: [
    { label: "Facebook", href: "https://www.facebook.com/share/176TYKvp5G" },
    { label: "Instagram", href: "https://www.instagram.com/iraivi_events/" },
    { label: "WhatsApp", href: "https://wa.me/message/2MJ7EXXHGXI7P1" },
    { label: "YouTube", href: "https://m.youtube.com/%40iraivievents" },
  ] as Array<{ label: string; href: string }>,
} as const;

export function whatsappHref(message: string = contact.whatsappDefaultMessage): string {
  return `${contact.whatsappLink}?text=${encodeURIComponent(message)}`;
}

export const telHref = `tel:${contact.phoneTel}`;
