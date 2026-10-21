import { parseYoutube } from "@/lib/youtube";
import type { LocalizedString } from "@/lib/utils";
import { mediaManifest, type MediaImage, type MediaManifest } from "./manifest";
import type { MediaZone, VideoInput } from "./schemas";

export type CoverKind = "own" | "youtube" | "none";

/**
 * The cover of a video, in this order: the owner's own cover (public/images/video-covers/<zone>/),
 * then the thumbnail cached from YouTube (public/images/video-covers/_youtube/<id>.webp), then
 * nothing, which the player draws as an ornamental panel. Nothing here ever calls YouTube.
 */
export function resolveVideoCover(
  video: Pick<VideoInput, "cover" | "youtube">,
  zone: MediaZone,
  manifest: Pick<MediaManifest, "videoCovers"> = mediaManifest,
): { kind: CoverKind; image?: MediaImage } {
  if (video.cover) {
    const own = manifest.videoCovers[`${zone}/${video.cover}`];
    if (own) return { kind: "own", image: own };
  }
  const id = parseYoutube(video.youtube)?.id;
  const cached = id ? manifest.videoCovers[`_youtube/${id}.webp`] : undefined;
  if (cached) return { kind: "youtube", image: cached };
  return { kind: "none" };
}

/** A video ready to show: ID, ratio, duration and the resolved cover. */
export type ResolvedVideo = {
  id: string;
  title: LocalizedString;
  youtubeId: string;
  portrait: boolean;
  duration?: string;
  cover?: MediaImage;
  coverKind: CoverKind;
};

export function resolveVideo(
  video: VideoInput,
  zone: MediaZone,
  manifest: Pick<MediaManifest, "videoCovers"> = mediaManifest,
): ResolvedVideo {
  const parsed = parseYoutube(video.youtube);
  if (!parsed) throw new Error(`Video "${video.id}": "${video.youtube}" is not a YouTube link`);
  const cover = resolveVideoCover(video, zone, manifest);
  return {
    id: video.id,
    title: video.title,
    youtubeId: parsed.id,
    portrait: parsed.portrait,
    ...(video.duration ? { duration: video.duration } : {}),
    ...(cover.image ? { cover: cover.image } : {}),
    coverKind: cover.kind,
  };
}
