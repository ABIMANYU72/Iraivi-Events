import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { SprigDivider } from "@/components/ui/ornaments/SprigDivider";
import { WEDDINGS_BASE } from "@/config/weddings";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  absoluteTitle: "Wedding Planner in Mayiladuthurai & Thirukkadaiyur | Iraivi Events",
  path: WEDDINGS_BASE,
  description:
    "Iraivi Events plans weddings, engagements and receptions in Mayiladuthurai and Thirukkadaiyur, Tamil Nadu. Call or WhatsApp to start planning.",
});

/** Minimal stub; the full home page is built in Phase 2. */
export default function WeddingsHomePage() {
  return (
    <Container>
      <Heading level={1}>Your wedding, planned with warmth and attention to every detail</Heading>
      <SprigDivider />
    </Container>
  );
}
