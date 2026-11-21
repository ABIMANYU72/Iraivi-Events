"use client";

import Image from "next/image";
import { Pause, Play, ChevronLeft, ChevronRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";
import { LotusLine } from "@/components/graphics/LotusLine";
import { SprigMark } from "@/components/ui/ornaments/SprigMark";
import {
  createEngine,
  slideLook,
  slidesToRender,
  type CarouselEngine,
  type EngineState,
} from "@/lib/carousel/engine";
import type { MediaImage as MediaImageData } from "@/lib/media/manifest";
import { Lightbox, type LightboxItem, type LightboxOrigin } from "./Lightbox";
import { MediaImage } from "./MediaImage";
import styles from "./GalleryCarousel.module.css";

/** A photo or a video, as plain data from the server. */
export type CarouselSlide = (
  | {
      kind: "photo";
      image: MediaImageData;
      alt: string;
      caption: string;
      level?: "Basic" | "Premium";
    }
  | {
      kind: "video";
      youtubeId: string;
      title: string;
      portrait: boolean;
      duration?: string;
      cover?: MediaImageData;
      caption: string;
    }
) & { key: string; sample: boolean };

export type CarouselLabels = {
  previous: string;
  next: string;
  pause: string;
  play: string;
  /** "{n} of {total}" */
  slideOf: string;
  video: string;
  sample: string;
  /** Prefix of a photo slide's name: "Open photo: <alt>" */
  open: string;
  /** Prefix of a video slide's name: "Play video: <title>" */
  playVideo: string;
  close: string;
  lightboxPrevious: string;
  lightboxNext: string;
  watchOnYoutube: string;
};

export type GalleryCarouselProps = {
  /** The service title: the carousel's accessible name */
  title: string;
  slides: CarouselSlide[];
  frame: "rounded" | "scallop" | "arch";
  fallback: "lotus" | "sprig";
  /** The first carousel of the page: its centre slide loads eagerly, everything else lazily */
  priority?: boolean;
  labels: CarouselLabels;
  /** No caption under the slides (the Celebrations cards), so the carousel is shorter */
  captionless?: boolean;
};

const REDUCED = "(prefers-reduced-motion: reduce)";
/** Distance between slide centres, as a share of the slide width, plus the CSS gap */
const STEP_RATIO = 0.9;

function subscribeReduced(onChange: () => void): () => void {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
const readReduced = () => window.matchMedia(REDUCED).matches;
const serverReduced = () => false;

function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}

/**
 * Three slides at once: the centre one largest, its neighbours smaller and dimmer. The slides
 * travel right to left on their own (one second in the centre, then an eased move), follow a
 * two-finger trackpad swipe (not a plain hover), and swipe on touch screens. The movement lives in
 * src/lib/carousel/engine.ts; this component draws it by writing CSS variables on the slides, so
 * React renders again only when a different slide becomes the centre. A click opens the Lightbox.
 */
export function GalleryCarousel({
  title,
  slides,
  frame,
  fallback,
  priority = false,
  labels,
  captionless = false,
}: GalleryCarouselProps) {
  const count = slides.length;
  const rootRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const engineRef = useRef<CarouselEngine | null>(null);
  const positionRef = useRef(0);
  const scrubbing = useRef(false);
  const touchStartX = useRef<number | null>(null);
  const dragged = useRef(false);
  const returnFocus = useRef<HTMLElement | null>(null);
  const onScreen = useRef(true);
  const lightboxOpen = useRef(false);
  /** Tells the engine whether it may autoplay: on screen and no lightbox open */
  const applyVisibility = useRef<() => void>(() => undefined);

  const [centre, setCentre] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const reduced = useSyncExternalStore(subscribeReduced, readReduced, serverReduced);
  const [active, setActive] = useState<number | null>(null);
  const [origin, setOrigin] = useState<LightboxOrigin | null>(null);

  /** Writes each slide's offset, size and opacity. Runs every frame while the track moves. */
  const paint = useCallback((position: number) => {
    const track = trackRef.current;
    if (!track) return;
    for (const node of Array.from(track.children) as HTMLElement[]) {
      const k = Number(node.dataset.k);
      const offset = k - position;
      const look = slideLook(offset);
      node.style.setProperty("--d", offset.toFixed(4));
      node.style.setProperty("--s", look.scale.toFixed(4));
      node.style.setProperty("--o", look.opacity.toFixed(4));
      node.style.zIndex = String(10 - Math.round(Math.abs(offset) * 2));
    }
    track.dataset.pos = position.toFixed(3);
  }, []);

  const onUpdate = useCallback(
    (state: EngineState) => {
      positionRef.current = state.position;
      const next = Math.round(state.position);
      setCentre((current) => (current === next ? current : next));
      paint(state.position);
      const root = rootRef.current;
      if (root) {
        const moving = state.phase === "moving" || state.phase === "scrub";
        if (root.dataset.moving !== String(moving)) root.dataset.moving = String(moving);
        root.dataset.playing = String(state.playing);
      }
      setUserPaused((current) => (current === state.userPaused ? current : state.userPaused));
    },
    [paint],
  );

  // Draw the slides again whenever a different set is rendered (new slides need their variables)
  useLayoutEffect(() => {
    paint(positionRef.current);
  }, [centre, count, paint]);

  // The engine, and the three reasons it may not autoplay: off screen, tab hidden, lightbox open
  useEffect(() => {
    const engine = createEngine({
      count,
      reducedMotion: window.matchMedia(REDUCED).matches,
      onUpdate,
    });
    engineRef.current = engine;
    positionRef.current = 0;
    engine.setTabVisible(!document.hidden);

    const root = rootRef.current;
    let observer: IntersectionObserver | undefined;
    const apply = () => engine.setVisible(onScreen.current && !lightboxOpen.current);
    applyVisibility.current = apply;
    if (root && typeof IntersectionObserver !== "undefined") {
      onScreen.current = false;
      observer = new IntersectionObserver(
        (entries) => {
          onScreen.current = entries.some((entry) => entry.isIntersecting);
          apply();
        },
        { threshold: 0.2 },
      );
      observer.observe(root);
    }
    apply();
    engine.start();

    const onVisibility = () => engine.setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer?.disconnect();
      engine.destroy();
      engineRef.current = null;
    };
  }, [count, onUpdate]);

  // The engine follows the visitor's reduced-motion setting while the page is open
  useEffect(() => {
    engineRef.current?.setReducedMotion(reduced);
  }, [reduced]);

  // Two fingers on a trackpad: a mostly horizontal wheel gesture moves the slides with the fingers.
  // A vertical one is left alone so the page still scrolls.
  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const onWheel = (event: WheelEvent) => {
      const engine = engineRef.current;
      if (!engine || count < 2) return;
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      if (!scrubbing.current) {
        scrubbing.current = true;
        engine.pointerEnter();
      }
      const root = rootRef.current;
      const first = trackRef.current?.firstElementChild as HTMLElement | null | undefined;
      const gap = root ? parseFloat(getComputedStyle(root).getPropertyValue("--gap")) || 16 : 16;
      const unit = first ? first.offsetWidth * STEP_RATIO + gap : 300;
      engine.pointerMove(-event.deltaX, unit);
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [count]);

  /** Pixels between two slide centres (CSS gap read from the stylesheet) */
  function stepPx(): number {
    const root = rootRef.current;
    const first = trackRef.current?.firstElementChild as HTMLElement | null | undefined;
    if (!root || !first) return 300;
    const gap = parseFloat(getComputedStyle(root).getPropertyValue("--gap")) || 16;
    return first.offsetWidth * STEP_RATIO + gap;
  }

  // A plain mouse hover does nothing: the slides keep playing. Only a two-finger trackpad swipe
  // (horizontal wheel events) makes them follow the fingers, and the carousel stays "held" until
  // the pointer leaves it.
  function onPointerLeave(event: React.PointerEvent) {
    if (event.pointerType === "touch" || !scrubbing.current) return;
    scrubbing.current = false;
    engineRef.current?.pointerLeave();
  }
  function onViewportMove(event: React.PointerEvent) {
    if (event.pointerType !== "touch") return;
    const start = touchStartX.current;
    if (start === null) return;
    const dx = event.clientX - start;
    if (Math.abs(dx) > 8) dragged.current = true;
    engineRef.current?.touchMove(dx, stepPx());
  }
  function onViewportDown(event: React.PointerEvent) {
    if (event.pointerType !== "touch" || count < 2) return;
    touchStartX.current = event.clientX;
    dragged.current = false;
    engineRef.current?.touchStart();
  }
  function endTouch(event: React.PointerEvent) {
    if (event.pointerType !== "touch" || touchStartX.current === null) return;
    const total = event.clientX - touchStartX.current;
    touchStartX.current = null;
    engineRef.current?.touchEnd(total, stepPx());
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (count < 2) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      engineRef.current?.next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      engineRef.current?.prev();
    }
  }

  // Keyboard focus counts as being "inside": autoplay waits (focus-visible only, so a click does not)
  function onFocus(event: React.FocusEvent) {
    try {
      if ((event.target as HTMLElement).matches(":focus-visible"))
        engineRef.current?.pointerEnter();
    } catch {
      // :focus-visible not supported: leave autoplay alone
    }
  }
  function onBlur(event: React.FocusEvent) {
    if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
      engineRef.current?.pointerLeave();
    }
  }

  function setLightbox(index: number | null) {
    lightboxOpen.current = index !== null;
    setActive(index);
    applyVisibility.current();
  }

  function open(index: number, element: HTMLElement) {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    returnFocus.current = element;
    const box = (element.querySelector("[data-frame-box]") ?? element).getBoundingClientRect();
    setOrigin({ x: box.x, y: box.y, width: box.width, height: box.height });
    setLightbox(index);
  }

  function close() {
    setLightbox(null);
    returnFocus.current?.focus();
  }

  const items: LightboxItem[] = slides.map((slide) =>
    slide.kind === "photo"
      ? { ...slide.image, alt: slide.alt, caption: slide.caption }
      : {
          kind: "video" as const,
          alt: slide.title,
          caption: slide.caption,
          youtubeId: slide.youtubeId,
          title: slide.title,
          portrait: slide.portrait,
          ...(slide.duration ? { duration: slide.duration } : {}),
          ...(slide.cover ? { cover: slide.cover } : {}),
        },
  );

  const rendered = slidesToRender(centre, count);
  const controls = count > 1;

  return (
    <div
      ref={rootRef}
      className={styles.carousel}
      data-frame={frame}
      data-count={count}
      data-captionless={captionless}
      data-reduced={reduced}
      data-moving="false"
      role="region"
      aria-roledescription="carousel"
      aria-label={title}
      onKeyDown={onKeyDown}
      onPointerLeave={onPointerLeave}
      onFocus={onFocus}
      onBlur={onBlur}
    >
      <div
        ref={viewportRef}
        className={styles.viewport}
        onPointerMove={onViewportMove}
        onPointerDown={onViewportDown}
        onPointerUp={endTouch}
        onPointerCancel={endTouch}
      >
        <ul ref={trackRef} className={styles.track} data-testid="carousel-track">
          {rendered.map((slot) => {
            const slide = slides[slot.index]!;
            const real = slot.role === "centre" || slot.role === "side";
            // The button is named by its content, so the visible caption is always part of the name
            // (WCAG 2.5.3): "Open photo: <alt>." in hidden text, then the caption
            const prefix = slide.kind === "photo" ? labels.open : labels.playVideo;
            const subject = slide.kind === "photo" ? slide.alt : slide.title;
            const hiddenName = subject === slide.caption ? `${prefix}:` : `${prefix}: ${subject}.`;
            const eager = priority && slot.role === "centre";
            // The first paint (also on the server) already has every slide in place; while the
            // track moves, paint() overwrites these each frame
            const offset = slot.k - centre;
            const look = slideLook(offset);
            return (
              <li
                key={slot.k}
                className={styles.slide}
                data-k={slot.k}
                data-role={slot.role}
                data-kind={slide.kind}
                data-index={slot.index}
                aria-hidden={real ? undefined : true}
                style={
                  {
                    "--d": offset,
                    "--s": look.scale,
                    "--o": look.opacity,
                    zIndex: 10 - Math.round(Math.abs(offset) * 2),
                  } as CSSProperties
                }
              >
                <div
                  role={real ? "group" : undefined}
                  aria-roledescription={real ? "slide" : undefined}
                  aria-label={
                    real && controls
                      ? format(labels.slideOf, { n: slot.index + 1, total: count })
                      : undefined
                  }
                >
                  <button
                    type="button"
                    className={styles.open}
                    tabIndex={real ? 0 : -1}
                    onClick={(event) => open(slot.index, event.currentTarget)}
                  >
                    <span className={styles.frame} data-frame-box="">
                      {slide.kind === "photo" ? (
                        <MediaImage
                          image={slide.image}
                          alt=""
                          fill
                          quality={60}
                          priority={eager}
                          sizes="(min-width: 48rem) 460px, 74vw"
                          className={styles.image}
                        />
                      ) : slide.cover ? (
                        <Image
                          src={slide.cover.src}
                          alt=""
                          fill
                          sizes="(min-width: 48rem) 460px, 74vw"
                          loading={eager ? "eager" : "lazy"}
                          priority={eager}
                          unoptimized={slide.cover.src.endsWith(".svg")}
                          {...(slide.cover.blur
                            ? { placeholder: "blur" as const, blurDataURL: slide.cover.blur }
                            : {})}
                          className={styles.image}
                        />
                      ) : (
                        <span className={styles.panel} aria-hidden="true">
                          {fallback === "sprig" ? (
                            <SprigMark size={96} className={styles.graphic} />
                          ) : (
                            <LotusLine className={styles.graphic} />
                          )}
                        </span>
                      )}
                      {slide.kind === "video" ? (
                        <>
                          <span className={styles.shade} aria-hidden="true" />
                          <svg
                            className={styles.play}
                            viewBox="0 0 68 48"
                            aria-hidden="true"
                            focusable="false"
                          >
                            <rect width="68" height="48" rx="12" className={styles.playBack} />
                            <path d="M27 14l20 10-20 10z" className={styles.playTriangle} />
                          </svg>
                        </>
                      ) : null}
                      <span className={styles.chips} aria-hidden="true">
                        {slide.kind === "video" ? (
                          <span className={styles.chip}>{labels.video}</span>
                        ) : slide.level ? (
                          <span className={styles.chip}>{slide.level}</span>
                        ) : null}
                        {slide.sample ? (
                          <span className={`${styles.chip} ${styles.sample}`}>{labels.sample}</span>
                        ) : null}
                      </span>
                    </span>
                    <span className={styles.srOnly}>{hiddenName}</span>{" "}
                    {captionless ? null : <span className={styles.caption}>{slide.caption}</span>}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {controls ? (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.control}
            onClick={() => engineRef.current?.prev()}
            aria-label={labels.previous}
          >
            <ChevronLeft aria-hidden="true" size={22} />
          </button>
          {!reduced ? (
            <button
              type="button"
              className={styles.control}
              onClick={() => engineRef.current?.setUserPaused(!userPaused)}
              aria-label={userPaused ? labels.play : labels.pause}
              aria-pressed={userPaused}
              data-testid="carousel-pause"
            >
              {userPaused ? (
                <Play aria-hidden="true" size={20} />
              ) : (
                <Pause aria-hidden="true" size={20} />
              )}
            </button>
          ) : null}
          <button
            type="button"
            className={styles.control}
            onClick={() => engineRef.current?.next()}
            aria-label={labels.next}
          >
            <ChevronRight aria-hidden="true" size={22} />
          </button>
        </div>
      ) : null}

      {active !== null ? (
        <Lightbox
          photos={items}
          player={{
            labels: { play: labels.playVideo, watchOnYoutube: labels.watchOnYoutube },
            fallback,
          }}
          index={active}
          labels={{
            close: labels.close,
            previous: labels.lightboxPrevious,
            next: labels.lightboxNext,
          }}
          origin={origin}
          onIndexChange={setActive}
          onClose={close}
        />
      ) : null}
    </div>
  );
}
