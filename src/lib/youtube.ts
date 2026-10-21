export type ParsedYoutube = {
  /** The 11-character video ID */
  id: string;
  /** A Shorts link marks the video as portrait (9:16); everything else is landscape (16:9) */
  portrait: boolean;
};

const ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
const WATCH_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);
/** Path prefixes that carry the ID as the next segment, and whether they mean portrait */
const PATH_PREFIXES: Record<string, boolean> = {
  embed: false,
  shorts: true,
  live: false,
  v: false,
};

/**
 * Reads a YouTube link or a plain ID and returns the 11-character ID. Accepts watch?v=, youtu.be/,
 * embed/, shorts/, live/ and v/ links, with extra parameters or timestamps. Anything else (other
 * sites, playlists without a video, malformed IDs) returns null.
 */
export function parseYoutube(value: string): ParsedYoutube | null {
  const text = value.trim();
  if (ID_PATTERN.test(text)) return { id: text, portrait: false };

  let url: URL;
  try {
    url = new URL(/^[a-z]+:\/\//i.test(text) ? text : `https://${text}`);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  const host = url.hostname.toLowerCase();
  const segments = url.pathname.split("/").filter(Boolean);

  if (host === "youtu.be") {
    const id = segments[0];
    return id && ID_PATTERN.test(id) ? { id, portrait: false } : null;
  }
  if (!WATCH_HOSTS.has(host)) return null;

  if (segments[0] === "watch") {
    const id = url.searchParams.get("v");
    return id && ID_PATTERN.test(id) ? { id, portrait: false } : null;
  }
  const prefix = segments[0];
  if (prefix && Object.prototype.hasOwnProperty.call(PATH_PREFIXES, prefix)) {
    const id = segments[1];
    return id && ID_PATTERN.test(id) ? { id, portrait: PATH_PREFIXES[prefix] ?? false } : null;
  }
  return null;
}

/** The watch link shown beside the player. */
export function youtubeWatchUrl(id: string): string {
  return `https://www.youtube.com/watch?v=${id}`;
}

/** The privacy-enhanced embed link; autoplay is only requested after a click. */
export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
}
