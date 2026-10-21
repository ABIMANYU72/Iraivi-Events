import { describe, expect, it } from "vitest";
import { resolveVideo, resolveVideoCover } from "@/lib/media/covers";
import type { MediaManifest } from "@/lib/media/manifest";

const ID = "dQw4w9WgXcQ";
const own = { src: "/images/video-covers/milestone/own.webp", width: 1280, height: 720 };
const cached = { src: `/images/video-covers/_youtube/${ID}.webp`, width: 1280, height: 720 };

const manifest = (videoCovers: MediaManifest["videoCovers"]) => ({ videoCovers });

describe("resolveVideoCover()", () => {
  it("prefers the owner's own cover over the cached thumbnail", () => {
    const result = resolveVideoCover(
      { youtube: ID, cover: "own.webp" },
      "milestone",
      manifest({ "milestone/own.webp": own, [`_youtube/${ID}.webp`]: cached }),
    );
    expect(result).toEqual({ kind: "own", image: own });
  });

  it("uses the cached YouTube thumbnail when there is no own cover", () => {
    const result = resolveVideoCover(
      { youtube: `https://youtu.be/${ID}` },
      "weddings",
      manifest({ [`_youtube/${ID}.webp`]: cached }),
    );
    expect(result).toEqual({ kind: "youtube", image: cached });
  });

  it("falls back to the cached thumbnail when the named own cover is missing", () => {
    const result = resolveVideoCover(
      { youtube: ID, cover: "missing.webp" },
      "milestone",
      manifest({ [`_youtube/${ID}.webp`]: cached }),
    );
    expect(result.kind).toBe("youtube");
  });

  it("returns nothing, for the ornamental panel, when neither exists", () => {
    expect(resolveVideoCover({ youtube: ID }, "milestone", manifest({}))).toEqual({ kind: "none" });
  });

  it("looks for an own cover only in the video's own zone", () => {
    const result = resolveVideoCover(
      { youtube: ID, cover: "own.webp" },
      "weddings",
      manifest({ "milestone/own.webp": own }),
    );
    expect(result.kind).toBe("none");
  });
});

describe("resolveVideo()", () => {
  it("returns the ID, the ratio, the duration and the cover", () => {
    const video = resolveVideo(
      {
        id: "v",
        title: { en: "Title" },
        youtube: `https://www.youtube.com/shorts/${ID}`,
        duration: "0:45",
      },
      "milestone",
      manifest({ [`_youtube/${ID}.webp`]: cached }),
    );
    expect(video).toMatchObject({
      id: "v",
      youtubeId: ID,
      portrait: true,
      duration: "0:45",
      cover: cached,
      coverKind: "youtube",
    });
  });

  it("throws for a value that is not YouTube", () => {
    expect(() =>
      resolveVideo(
        { id: "v", title: { en: "T" }, youtube: "https://vimeo.com/1" },
        "milestone",
        manifest({}),
      ),
    ).toThrow(/not a YouTube link/);
  });
});
