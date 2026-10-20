import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import { MILESTONE_BASE } from "@/config/milestone";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  absoluteTitle: "Thirukkadaiyur 60th & 80th Wedding Planner | Iraivi Events",
  path: MILESTONE_BASE,
  description:
    "Iraivi Events arranges 60th, 70th and 80th wedding ceremonies at Thirukkadaiyur with care, tradition and respect for elders. Call +91 99628 40408.",
});

/** Minimal stub; the full home page is built in Phase 2. */
export default function MilestoneHomePage() {
  return (
    <Container>
      <Heading level={1}>60th, 70th & 80th wedding ceremonies at Thirukkadaiyur</Heading>
    </Container>
  );
}
