import {
  BedDouble,
  BookOpen,
  CircleHelp,
  Flame,
  HeartHandshake,
  Landmark,
  ListChecks,
  Plane,
  Route,
  Scale,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  guide: BookOpen,
  accordion: CircleHelp,
  elder: HeartHandshake,
  compare: Scale,
  checklist: ListChecks,
  stay: BedDouble,
  catering: UtensilsCrossed,
  timeline: Route,
  journey: Plane,
  glossary: Flame,
  story: Landmark,
};

/** The line drawing that stands for a post's layout, used in headers and on index cards. */
export function MotifIcon({
  layout = "guide",
  size = 64,
  className,
}: {
  layout?: string;
  size?: number;
  className?: string;
}) {
  const Icon = ICONS[layout] ?? BookOpen;
  return <Icon aria-hidden="true" size={size} strokeWidth={1.5} className={className} />;
}
