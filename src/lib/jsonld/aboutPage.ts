import { contact } from "@/config/contact";
import { site } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

type AboutPageInput = {
  name: string;
  description: string;
  /** Added as the founder only when a name has been filled in */
  founder?: { name: string; role?: string };
};

/** AboutPage plus the Organization it is about. No founding date: none has been given. */
export function buildAboutPageJsonLd({ name, description, founder }: AboutPageInput) {
  const [street, landmark, locality] = contact.addressLines;
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name,
    description,
    url: absoluteUrl("/aboutus"),
    mainEntity: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
      telephone: contact.phoneTel,
      email: contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: `${street}, ${landmark}`,
        addressLocality: locality,
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      areaServed: ["Mayiladuthurai", "Thirukadaiyur"],
      sameAs: contact.social.map((item) => item.href),
      ...(founder?.name
        ? {
            founder: {
              "@type": "Person",
              name: founder.name,
              ...(founder.role ? { jobTitle: founder.role } : {}),
            },
          }
        : {}),
    },
  };
}
