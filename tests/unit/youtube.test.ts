import { describe, expect, it } from "vitest";
import { parseYoutube, youtubeEmbedUrl, youtubeWatchUrl } from "@/lib/youtube";

const ID = "dQw4w9WgXcQ";

describe("parseYoutube()", () => {
  it.each([
    [`https://www.youtube.com/watch?v=${ID}`],
    [`https://youtube.com/watch?v=${ID}`],
    [`https://m.youtube.com/watch?v=${ID}`],
    [`https://www.youtube.com/watch?v=${ID}&t=42s`],
    [`https://www.youtube.com/watch?feature=share&v=${ID}&list=PL123`],
    [`https://youtu.be/${ID}`],
    [`https://youtu.be/${ID}?t=90`],
    [`https://www.youtube.com/embed/${ID}`],
    [`https://www.youtube-nocookie.com/embed/${ID}?rel=0`],
    [`https://www.youtube.com/live/${ID}?feature=share`],
    [`www.youtube.com/watch?v=${ID}`],
    [`  ${ID}  `],
    [ID],
  ])("reads the ID from %s as landscape", (value) => {
    expect(parseYoutube(value)).toEqual({ id: ID, portrait: false });
  });

  it("marks a Shorts link portrait", () => {
    expect(parseYoutube(`https://www.youtube.com/shorts/${ID}`)).toEqual({
      id: ID,
      portrait: true,
    });
    expect(parseYoutube(`https://youtube.com/shorts/${ID}?feature=share`)).toEqual({
      id: ID,
      portrait: true,
    });
  });

  it.each([
    [""],
    ["not a link"],
    ["https://example.com/watch?v=dQw4w9WgXcQ"],
    ["https://vimeo.com/123456789"],
    ["https://www.youtube.com/"],
    ["https://www.youtube.com/watch"],
    ["https://www.youtube.com/watch?v=short"],
    ["https://www.youtube.com/playlist?list=PL1234567890"],
    ["https://www.youtube.com/@iraivievents"],
    ["https://youtu.be/"],
    ["ftp://www.youtube.com/watch?v=dQw4w9WgXcQ"],
    ["javascript:alert(1)"],
    ["dQw4w9WgXc"],
    ["dQw4w9WgXcQQ"],
    ["dQw4w9Wg XcQ"],
    ["https://www.youtube.com.evil.com/watch?v=dQw4w9WgXcQ"],
  ])("rejects %j", (value) => {
    expect(parseYoutube(value)).toBeNull();
  });

  it("builds the watch and privacy-enhanced embed links", () => {
    expect(youtubeWatchUrl(ID)).toBe(`https://www.youtube.com/watch?v=${ID}`);
    expect(youtubeEmbedUrl(ID)).toBe(
      `https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0&playsinline=1&modestbranding=1`,
    );
  });
});
