/**
 * The movement of the gallery carousel, with no React and no DOM. It keeps one number, `position`
 * (in slide units; slide `round(position)` is in the centre), and moves it:
 *
 *  - autoplay: the centre slide dwells for `dwellMs`, then the track eases to the next slide
 *    (position goes up, so the slides travel right to left), and so on, forever;
 *  - scrub: while the pointer is inside, autoplay stops and moving the pointer right moves the
 *    slides right (position goes down), left moves them left (position goes up); when the pointer
 *    stops for `snapDelayMs` the track eases to the nearest slide; when it leaves, autoplay
 *    resumes after `resumeDelayMs`;
 *  - touch: a drag follows the finger, lets go on the nearest slide (a short flick still moves one)
 *    and autoplay resumes `touchResumeMs` later;
 *  - buttons and arrow keys: next and previous, eased (or instant with reduced motion).
 *
 * The position is never wrapped: the slide in the centre is `mod(round(position), count)`, so the
 * loop is endless in both directions. Only one animation frame loop exists, and only while the
 * track is easing. Time comes from an injected clock so tests can use fake timers.
 */

export type Clock = {
  now(): number;
  raf(callback: (time: number) => void): number;
  cancelRaf(id: number): void;
  setTimeout(callback: () => void, ms: number): number;
  clearTimeout(id: number): void;
};

export const browserClock: Clock = {
  now: () => performance.now(),
  raf: (callback) => requestAnimationFrame(callback),
  cancelRaf: (id) => cancelAnimationFrame(id),
  setTimeout: (callback, ms) => window.setTimeout(callback, ms),
  clearTimeout: (id) => window.clearTimeout(id),
};

export type Phase = "idle" | "dwell" | "moving" | "scrub";

export type EngineState = {
  /** Continuous, unwrapped: the slide in the centre is round(position) */
  position: number;
  phase: Phase;
  /** Index (0 to count - 1) of the slide in the centre */
  centre: number;
  /** True while autoplay is allowed to run (on screen, tab visible, not paused, not hovered) */
  playing: boolean;
  userPaused: boolean;
};

export type EngineOptions = {
  count: number;
  /** How long the centre slide stays before the track moves */
  dwellMs?: number;
  /** How long a move to the next slide takes */
  moveMs?: number;
  /** The pointer stopping this long makes the track settle on the nearest slide */
  snapDelayMs?: number;
  /** How long that settling takes */
  snapMs?: number;
  /** After the pointer leaves, autoplay resumes this much later */
  resumeDelayMs?: number;
  /** After a touch ends, autoplay resumes this much later */
  touchResumeMs?: number;
  /** Slides moved per slide-width of pointer travel */
  scrubFactor?: number;
  reducedMotion?: boolean;
  clock?: Clock;
  onUpdate: (state: EngineState) => void;
};

export const DEFAULTS = {
  dwellMs: 1000,
  moveMs: 700,
  snapDelayMs: 350,
  snapMs: 400,
  resumeDelayMs: 800,
  touchResumeMs: 3000,
  scrubFactor: 1.2,
} as const;

/** Smooth start and end. */
export function easeInOut(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/** A modulo that is never negative. */
export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

/** Scale and opacity of a slide `offset` slide-widths from the centre (negative: to the left). */
export function slideLook(offset: number): { scale: number; opacity: number } {
  const d = Math.abs(offset);
  if (d >= 2) return { scale: 0.7, opacity: 0 };
  if (d <= 1) return { scale: 1 - 0.2 * d, opacity: 1 - 0.35 * d };
  const further = d - 1;
  return { scale: 0.8 - 0.1 * further, opacity: 0.65 * (1 - further) };
}

export type SlideRole = "centre" | "side" | "clone" | "hidden";

export type RenderedSlide = {
  /** Absolute slot number; stable while the slide travels, so React keeps its element */
  k: number;
  /** Which item it shows */
  index: number;
  /** Distance from the centre in slides (position-dependent, fractional while moving) */
  offset: number;
  /**
   * centre and side slides are real; a repeated item (2 items, or the second step away) is a
   * clone, to be hidden from assistive technology; slides two steps away are hidden.
   */
  role: SlideRole;
};

/**
 * The slides to draw for a position: only those within two slots of the centre, however many
 * items there are. One item is drawn once, centred.
 */
export function slidesToRender(position: number, count: number): RenderedSlide[] {
  if (count <= 0) return [];
  const centre = Math.round(position);
  if (count === 1) return [{ k: centre, index: 0, offset: centre - position, role: "centre" }];
  const slides: RenderedSlide[] = [];
  for (let k = centre - 2; k <= centre + 2; k += 1) {
    const step = k - centre;
    let role: SlideRole;
    if (step === 0) role = "centre";
    else if (Math.abs(step) === 2) role = "hidden";
    else if (count === 2 && step === -1) role = "clone";
    else role = "side";
    slides.push({ k, index: mod(k, count), offset: k - position, role });
  }
  return slides;
}

export type CarouselEngine = {
  getState(): EngineState;
  /** Begins autoplay (after the first dwell) when it is allowed */
  start(): void;
  /** Autoplay and scrub only run while the carousel is on screen and the tab is visible */
  setVisible(visible: boolean): void;
  setTabVisible(visible: boolean): void;
  setUserPaused(paused: boolean): void;
  setReducedMotion(reduced: boolean): void;
  setCount(count: number): void;
  next(): void;
  prev(): void;
  pointerEnter(): void;
  /** dx: pixels moved right (negative: left); unit: pixel width of one slide step */
  pointerMove(dx: number, unit: number): void;
  pointerLeave(): void;
  touchStart(): void;
  touchMove(dx: number, unit: number): void;
  /** total: the whole drag in pixels (negative: left) */
  touchEnd(total: number, unit: number): void;
  destroy(): void;
};

export function createEngine(options: EngineOptions): CarouselEngine {
  const clock = options.clock ?? browserClock;
  const dwellMs = options.dwellMs ?? DEFAULTS.dwellMs;
  const moveMs = options.moveMs ?? DEFAULTS.moveMs;
  const snapDelayMs = options.snapDelayMs ?? DEFAULTS.snapDelayMs;
  const snapMs = options.snapMs ?? DEFAULTS.snapMs;
  const resumeDelayMs = options.resumeDelayMs ?? DEFAULTS.resumeDelayMs;
  const touchResumeMs = options.touchResumeMs ?? DEFAULTS.touchResumeMs;
  const scrubFactor = options.scrubFactor ?? DEFAULTS.scrubFactor;

  let count = Math.max(0, Math.floor(options.count));
  let reduced = options.reducedMotion ?? false;
  let position = 0;
  let visible = true;
  let tabVisible = true;
  let userPaused = false;
  let hovering = false;
  let touching = false;
  let scrubbing = false;
  let destroyed = false;

  let tween: { from: number; to: number; start: number; duration: number } | null = null;
  let rafId: number | null = null;
  let dwellTimer: number | null = null;
  let snapTimer: number | null = null;
  /** Wait this long (instead of dwellMs) before the next move, once */
  let pendingDelay: number | null = null;
  let touchOrigin = 0;

  const canAutoplay = () =>
    count >= 2 && !reduced && visible && tabVisible && !userPaused && !hovering && !touching;

  function state(): EngineState {
    const phase: Phase = tween
      ? "moving"
      : scrubbing
        ? "scrub"
        : dwellTimer !== null
          ? "dwell"
          : "idle";
    return {
      position,
      phase,
      centre: count > 0 ? mod(Math.round(position), count) : 0,
      playing: canAutoplay(),
      userPaused,
    };
  }

  const emit = () => options.onUpdate(state());

  function clearDwell() {
    if (dwellTimer !== null) clock.clearTimeout(dwellTimer);
    dwellTimer = null;
  }
  function clearSnap() {
    if (snapTimer !== null) clock.clearTimeout(snapTimer);
    snapTimer = null;
  }
  function stopTween() {
    if (rafId !== null) clock.cancelRaf(rafId);
    rafId = null;
    tween = null;
  }

  /** Starts the dwell before the next move, when autoplay is allowed and nothing else is going on. */
  function evaluate() {
    if (destroyed) return;
    if (!canAutoplay()) {
      clearDwell();
      emit();
      return;
    }
    if (tween || dwellTimer !== null || scrubbing) {
      emit();
      return;
    }
    const wait = pendingDelay ?? dwellMs;
    pendingDelay = null;
    dwellTimer = clock.setTimeout(() => {
      dwellTimer = null;
      if (canAutoplay()) animateTo(Math.round(position) + 1, moveMs);
      else evaluate();
    }, wait);
    emit();
  }

  function frame(time: number) {
    rafId = null;
    if (!tween || destroyed) return;
    const t = tween.duration > 0 ? (time - tween.start) / tween.duration : 1;
    if (t >= 1) {
      position = tween.to;
      tween = null;
      emit();
      evaluate();
      return;
    }
    position = tween.from + (tween.to - tween.from) * easeInOut(t);
    emit();
    rafId = clock.raf(frame);
  }

  function animateTo(target: number, ms: number) {
    clearDwell();
    stopTween();
    scrubbing = false;
    if (ms <= 0 || reduced || target === position) {
      position = target;
      emit();
      evaluate();
      return;
    }
    tween = { from: position, to: target, start: clock.now(), duration: ms };
    emit();
    rafId = clock.raf(frame);
  }

  function snapToNearest() {
    snapTimer = null;
    scrubbing = false;
    animateTo(Math.round(position), snapMs);
  }

  function step(delta: number) {
    if (count < 2) return;
    // Chained presses keep counting from where the track is heading
    const base = tween ? tween.to : Math.round(position);
    clearSnap();
    animateTo(base + delta, moveMs);
  }

  return {
    getState: state,
    start: evaluate,

    setVisible(value) {
      visible = value;
      evaluate();
    },
    setTabVisible(value) {
      tabVisible = value;
      evaluate();
    },
    setUserPaused(paused) {
      userPaused = paused;
      evaluate();
    },
    setReducedMotion(value) {
      reduced = value;
      if (reduced) {
        clearDwell();
        clearSnap();
        stopTween();
        scrubbing = false;
        position = Math.round(position);
      }
      evaluate();
    },
    setCount(value) {
      count = Math.max(0, Math.floor(value));
      evaluate();
    },

    next: () => step(1),
    prev: () => step(-1),
    pointerEnter() {
      hovering = true;
      clearDwell();
      evaluate();
    },
    pointerMove(dx, unit) {
      if (!hovering || reduced || count < 2 || unit <= 0 || dx === 0) return;
      stopTween();
      clearDwell();
      clearSnap();
      scrubbing = true;
      position -= (dx / unit) * scrubFactor;
      emit();
      snapTimer = clock.setTimeout(snapToNearest, snapDelayMs);
    },
    pointerLeave() {
      hovering = false;
      pendingDelay = resumeDelayMs;
      if (snapTimer !== null || scrubbing) {
        clearSnap();
        snapToNearest();
        return;
      }
      evaluate();
    },

    touchStart() {
      touching = true;
      clearDwell();
      clearSnap();
      stopTween();
      scrubbing = true;
      touchOrigin = position;
      emit();
    },
    touchMove(dx, unit) {
      // With reduced motion the slides do not follow the finger; the swipe moves them on release
      if (!touching || reduced || count < 2 || unit <= 0) return;
      position = touchOrigin - dx / unit;
      emit();
    },
    touchEnd(total, unit) {
      if (!touching) return;
      touching = false;
      scrubbing = false;
      pendingDelay = touchResumeMs;
      let target = Math.round(position);
      // A short flick still moves one slide
      if (target === Math.round(touchOrigin) && Math.abs(total) > Math.max(20, unit * 0.12)) {
        target += total < 0 ? 1 : -1;
      }
      animateTo(target, snapMs);
    },

    destroy() {
      destroyed = true;
      clearDwell();
      clearSnap();
      stopTween();
    },
  };
}
