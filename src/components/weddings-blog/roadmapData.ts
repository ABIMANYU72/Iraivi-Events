import timeline from "@/content/weddings/planning-timeline.json";

export type RoadmapTask = { id: string; text: string; tag: string };
export type RoadmapStage = {
  id: string;
  label: string;
  unit: string;
  kicker: string;
  title: string;
  intro: string;
  risk: string;
  tip: string;
  tasks: RoadmapTask[];
  links?: Array<{ label: string; href: string }>;
};
export type CompressedStage = { id: string; title: string; tasks: string[]; note?: string };

export const ROADMAP_STAGES = timeline.stages as RoadmapStage[];
export const COMPRESSED_STAGES = timeline.compressed as CompressedStage[];

/** Stable local-storage keys, specific to this blog post. */
export const ROADMAP_STORAGE_KEY = "iraivi:weddings:planning-timeline:v1";
export const COMPRESSED_STORAGE_KEY = "iraivi:weddings:three-month-plan:v1";

export type TagTone = "family" | "planner" | "both";

/** FAMILY is a family task, anything led by the planner or a team is "planner", the rest are shared. */
export function tagTone(tag: string): TagTone {
  if (tag === "FAMILY") return "family";
  if (tag.startsWith("PLANNER")) return "planner";
  return "both";
}

export function allTaskIds(): string[] {
  return ROADMAP_STAGES.flatMap((stage) => stage.tasks.map((task) => `${stage.id}:${task.id}`));
}

export function compressedTaskIds(): string[] {
  return COMPRESSED_STAGES.flatMap((stage) => stage.tasks.map((_, i) => `${stage.id}:${i}`));
}
