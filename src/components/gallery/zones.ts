import type { HrefZone } from "@/lib/zoneHref";

export type GalleryZone = HrefZone;

export type ZoneLook = {
  /** Picture frames: clean rounded (Zone 1), arched top with a scalloped feel (Zone 2), arch in rose gold (Zone 3) */
  frame: "rounded" | "scallop" | "arch";
  /** The drawing on an ornamental panel when there is no picture */
  fallback: "lotus" | "sprig";
};

export const zoneLooks: Record<GalleryZone, ZoneLook> = {
  main: { frame: "rounded", fallback: "lotus" },
  milestone: { frame: "scallop", fallback: "lotus" },
  weddings: { frame: "arch", fallback: "sprig" },
};
