import type { ServiceItem } from "./gallery";
import type { ResolvedTestimonial } from "./testimonials";

/** True only in development with SHOW_DEV_FIXTURES=true. */
export function fixturesEnabled(env: Record<string, string | undefined> = process.env): boolean {
  return env.NODE_ENV !== "production" && env.SHOW_DEV_FIXTURES === "true";
}

/*
 * The fixtures are loaded behind a NODE_ENV check that the build replaces with a constant, so a
 * production bundle drops the require (and with it every fixture) instead of shipping it.
 */
export function loadFixtureGalleryItems(): Record<string, ServiceItem[]> {
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return (require("@/content/_dev-fixtures") as typeof import("@/content/_dev-fixtures"))
      .fixtureServiceItems;
  }
  return {};
}

export function loadFixtureTestimonials(): ResolvedTestimonial[] {
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return (require("@/content/_dev-fixtures") as typeof import("@/content/_dev-fixtures"))
      .fixtureTestimonials;
  }
  return [];
}
