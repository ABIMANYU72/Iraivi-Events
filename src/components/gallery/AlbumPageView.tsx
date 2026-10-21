import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { PageHero } from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { galleryCopy, mediaCopy } from "@/content/gallery-copy";
import { getVisibleWork, albumCounts, countLabel, type ResolvedAlbum } from "@/lib/media/albums";
import { formatMonth, galleryHref, albumHref, projectHref } from "@/lib/media/links";
import { t, type LocalizedString } from "@/lib/utils";
import { zoneHref } from "@/lib/zoneHref";
import { AlbumSubnav } from "./AlbumSubnav";
import { Breadcrumb } from "./Breadcrumb";
import { PhotoGrid } from "./PhotoGrid";
import { VideoPlayer } from "./VideoPlayer";
import { zoneLooks } from "./zones";
import styles from "./AlbumPageView.module.css";

export type AlbumPageViewProps = {
  album: ResolvedAlbum;
  /** The zone's own name in the breadcrumb, for example "Weddings by Iraivi Events" */
  rootLabel: LocalizedString;
  homeLabel: LocalizedString;
  sections: {
    albumHeader: string;
    albumNav: string;
    albumVideos: string;
    albumPhotos: string;
    albumPager: string;
  };
  previous?: ResolvedAlbum;
  next?: ResolvedAlbum;
};

/**
 * One album: breadcrumb, title and counters, an optional "View the project" button, a sticky mini
 * navigation, the videos (covers with play buttons), the photos (a masonry with a lightbox) and
 * the previous and next album of the zone.
 */
export function AlbumPageView({
  album,
  rootLabel,
  homeLabel,
  sections,
  previous,
  next,
}: AlbumPageViewProps) {
  const zone = album.zone;
  const look = zoneLooks[zone];
  const counts = albumCounts(album);
  const month = formatMonth(album.date);
  const work = getVisibleWork(zone, album.workSlug);
  const copy = galleryCopy.album;
  const subnav = [
    ...(counts.videos > 0 ? [{ id: "videos", label: t(copy.videosHeading) }] : []),
    ...(counts.photos > 0 ? [{ id: "photos", label: t(copy.photosHeading) }] : []),
  ];
  const labels = {
    open: t(mediaCopy.lightbox.open),
    close: t(mediaCopy.lightbox.close),
    previous: t(mediaCopy.lightbox.previous),
    next: t(mediaCopy.lightbox.next),
  };
  const playerLabels = {
    play: t(mediaCopy.player.play),
    watchOnYoutube: t(mediaCopy.player.watchOnYoutube),
  };

  return (
    <>
      <Breadcrumb
        label={t(copy.breadcrumbLabel)}
        items={[
          { label: t(homeLabel), href: "/" },
          { label: t(rootLabel), href: zoneHref(zone, "/") },
          { label: t(galleryCopy.title), href: galleryHref(zone) },
          { label: t(album.title) },
        ]}
      />
      <PageHero
        section={sections.albumHeader}
        id="album-heading"
        eyebrow={t(album.eventType)}
        title={t(album.title)}
        intro={t(album.summary)}
        align="start"
        decor={zone === "milestone" ? "kolam" : zone === "weddings" ? "garland" : "lotus"}
        strip={
          zone === "milestone" ? (
            <div className={styles.skyline} aria-hidden="true">
              <GopuramSkyline layer={2} />
            </div>
          ) : undefined
        }
      >
        <ul className={styles.meta}>
          {month ? <li>{month}</li> : null}
          {counts.photos > 0 ? (
            <li>
              {countLabel(counts.photos, t(galleryCopy.card.photo), t(galleryCopy.card.photos))}
            </li>
          ) : null}
          {counts.videos > 0 ? (
            <li>
              {countLabel(counts.videos, t(galleryCopy.card.video), t(galleryCopy.card.videos))}
            </li>
          ) : null}
          {album.isSample ? <li className={styles.sample}>{t(mediaCopy.sample)}</li> : null}
        </ul>
        {work ? (
          <div className={styles.project}>
            <Button href={projectHref(zone, work.slug)} variant="secondary" arrow>
              {t(copy.viewProject)}
            </Button>
          </div>
        ) : null}
      </PageHero>

      {subnav.length > 1 ? (
        <AlbumSubnav label={t(copy.subnavLabel)} items={subnav} section={sections.albumNav} />
      ) : null}

      {counts.videos > 0 ? (
        <Section
          variant="ivory"
          id="videos"
          dataSection={sections.albumVideos}
          labelledBy="videos-heading"
        >
          <Heading level={2} id="videos-heading">
            {t(copy.videosHeading)}
          </Heading>
          <ul className={styles.videos}>
            {album.videos.map((video, index) => (
              <li key={video.id} data-ratio={video.portrait ? "portrait" : "landscape"}>
                <div className={styles.videoFrame} data-frame={look.frame}>
                  <VideoPlayer
                    youtubeId={video.youtubeId}
                    title={t(video.title)}
                    portrait={video.portrait}
                    duration={video.duration}
                    cover={video.cover}
                    fallback={look.fallback}
                    priority={index === 0}
                    labels={playerLabels}
                    sizes="(min-width: 64rem) 40vw, 100vw"
                  />
                </div>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {counts.photos > 0 ? (
        <Section
          variant="sandal"
          id="photos"
          dataSection={sections.albumPhotos}
          labelledBy="photos-heading"
        >
          <Heading level={2} id="photos-heading">
            {t(copy.photosHeading)}
          </Heading>
          <PhotoGrid
            photos={album.photos.map((photo) => ({
              src: photo.src,
              width: photo.width,
              height: photo.height,
              ...(photo.blur ? { blur: photo.blur } : {}),
              alt: photo.alt,
              ...(photo.caption ? { caption: t(photo.caption) } : {}),
            }))}
            labels={labels}
            frame={look.frame}
          />
        </Section>
      ) : null}

      <Section variant="ivory" dataSection={sections.albumPager} labelledBy="pager-heading">
        <h2 id="pager-heading" className={styles.visuallyHidden}>
          {t(copy.pagerLabel)}
        </h2>
        <nav aria-label={t(copy.pagerLabel)} className={styles.pager}>
          {previous ? (
            <Link href={albumHref(previous)} className={styles.pagerLink} rel="prev">
              <ArrowLeft aria-hidden="true" size={18} />
              <span>
                <span className={styles.pagerHint}>{t(copy.previous)}</span>
                <span className={styles.pagerTitle}>{t(previous.title)}</span>
              </span>
            </Link>
          ) : (
            <span />
          )}
          <Button href={galleryHref(zone)} variant="secondary">
            {t(copy.backToGallery)}
          </Button>
          {next ? (
            <Link
              href={albumHref(next)}
              className={`${styles.pagerLink} ${styles.pagerNext}`}
              rel="next"
            >
              <span>
                <span className={styles.pagerHint}>{t(copy.next)}</span>
                <span className={styles.pagerTitle}>{t(next.title)}</span>
              </span>
              <ArrowRight aria-hidden="true" size={18} />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </Section>
    </>
  );
}
