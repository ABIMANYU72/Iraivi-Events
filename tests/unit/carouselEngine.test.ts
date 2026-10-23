import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  createEngine,
  easeInOut,
  mod,
  slideLook,
  slidesToRender,
  type Clock,
  type EngineOptions,
  type EngineState,
} from "@/lib/carousel/engine";

/** A clock made of the fake timers: 16ms frames, Date.now() for the time. */
const clock: Clock = {
  now: () => Date.now(),
  raf: (callback) => setTimeout(() => callback(Date.now()), 16) as unknown as number,
  cancelRaf: (id) => clearTimeout(id),
  setTimeout: (callback, ms) => setTimeout(callback, ms) as unknown as number,
  clearTimeout: (id) => clearTimeout(id),
};

const DWELL = 1000;
const MOVE = 700;
/** Past the end of a move (frames are 16ms) */
const MOVE_DONE = MOVE + 40;

function make(count: number, options: Partial<EngineOptions> = {}) {
  const updates: EngineState[] = [];
  const engine = createEngine({ count, clock, onUpdate: (s) => updates.push(s), ...options });
  return { engine, updates, position: () => engine.getState().position };
}

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

describe("autoplay", () => {
  it("keeps the centre slide for 1 second, then moves to the next", () => {
    const { engine, position } = make(5);
    engine.start();
    expect(engine.getState().phase).toBe("dwell");
    vi.advanceTimersByTime(DWELL - 1);
    expect(position()).toBe(0);
    vi.advanceTimersByTime(1);
    expect(engine.getState().phase).toBe("moving");
    vi.advanceTimersByTime(MOVE / 2);
    expect(position()).toBeGreaterThan(0);
    expect(position()).toBeLessThan(1);
    vi.advanceTimersByTime(MOVE_DONE);
    expect(position()).toBe(1);
    expect(engine.getState().phase).toBe("dwell");
  });

  it("eases: slow at the start, fast in the middle", () => {
    expect(easeInOut(0)).toBe(0);
    expect(easeInOut(1)).toBe(1);
    expect(easeInOut(0.1)).toBeLessThan(0.1);
    expect(easeInOut(0.5)).toBeCloseTo(0.5, 5);
    expect(easeInOut(0.9)).toBeGreaterThan(0.9);
  });

  it("goes round and round: with 5 items every one is the centre in turn, forever", () => {
    const { engine } = make(5);
    engine.start();
    const centres: number[] = [engine.getState().centre];
    for (let i = 0; i < 11; i += 1) {
      vi.advanceTimersByTime(DWELL + MOVE_DONE);
      centres.push(engine.getState().centre);
    }
    expect(centres).toEqual([0, 1, 2, 3, 4, 0, 1, 2, 3, 4, 0, 1]);
  });

  it("loops 3 items", () => {
    const { engine } = make(3);
    engine.start();
    const centres: number[] = [];
    for (let i = 0; i < 4; i += 1) {
      vi.advanceTimersByTime(DWELL + MOVE_DONE);
      centres.push(engine.getState().centre);
    }
    expect(centres).toEqual([1, 2, 0, 1]);
  });

  it("loops 2 items by repeating them", () => {
    const { engine } = make(2);
    engine.start();
    const centres: number[] = [];
    for (let i = 0; i < 4; i += 1) {
      vi.advanceTimersByTime(DWELL + MOVE_DONE);
      centres.push(engine.getState().centre);
    }
    expect(centres).toEqual([1, 0, 1, 0]);
    // The slide on the left is a repeat of the one on the right, so it is a clone
    const roles = slidesToRender(engine.getState().position, 2).map((s) => s.role);
    expect(roles).toEqual(["hidden", "clone", "centre", "side", "hidden"]);
  });

  it("does nothing with 1 item: no autoplay, no movement", () => {
    const { engine, position } = make(1);
    engine.start();
    expect(engine.getState().phase).toBe("idle");
    engine.next();
    engine.prev();
    vi.advanceTimersByTime(10_000);
    expect(position()).toBe(0);
    expect(slidesToRender(0, 1)).toEqual([{ k: 0, index: 0, offset: 0, role: "centre" }]);
  });

  it("stops while the carousel is off screen or the tab is hidden, and resumes after", () => {
    const { engine, position } = make(5);
    engine.start();
    engine.setVisible(false);
    vi.advanceTimersByTime(5000);
    expect(position()).toBe(0);
    engine.setVisible(true);
    engine.setTabVisible(false);
    vi.advanceTimersByTime(5000);
    expect(position()).toBe(0);
    engine.setTabVisible(true);
    vi.advanceTimersByTime(DWELL + MOVE_DONE);
    expect(position()).toBe(1);
  });

  it("stays paused once the user pauses it, even after the pointer leaves", () => {
    const { engine, position } = make(5);
    engine.start();
    engine.setUserPaused(true);
    engine.pointerEnter();
    engine.pointerLeave();
    vi.advanceTimersByTime(10_000);
    expect(position()).toBe(0);
    expect(engine.getState().userPaused).toBe(true);
    engine.setUserPaused(false);
    vi.advanceTimersByTime(DWELL + MOVE_DONE);
    expect(position()).toBe(1);
  });

  it("has no animation frame loop while it is idle", () => {
    const { engine, updates } = make(5);
    engine.start();
    updates.length = 0;
    vi.advanceTimersByTime(DWELL - 20);
    expect(updates).toHaveLength(0);
    engine.destroy();
  });
});

describe("next and previous", () => {
  it("wraps forwards and backwards", () => {
    const { engine } = make(3);
    engine.prev();
    vi.advanceTimersByTime(MOVE_DONE);
    expect(engine.getState().position).toBe(-1);
    expect(engine.getState().centre).toBe(2);
    engine.next();
    engine.next();
    engine.next();
    vi.advanceTimersByTime(MOVE_DONE);
    expect(engine.getState().position).toBe(2);
    expect(engine.getState().centre).toBe(2);
    engine.next();
    vi.advanceTimersByTime(MOVE_DONE);
    expect(engine.getState().centre).toBe(0);
  });

  it("counts chained presses from where the track is heading", () => {
    const { engine } = make(5);
    engine.next();
    vi.advanceTimersByTime(100);
    engine.next();
    vi.advanceTimersByTime(MOVE_DONE * 2);
    expect(engine.getState().position).toBe(2);
  });

  it("mod() is never negative", () => {
    expect(mod(-1, 5)).toBe(4);
    expect(mod(-5, 5)).toBe(0);
    expect(mod(7, 5)).toBe(2);
  });
});

describe("pointer scrub", () => {
  it("stops autoplay while the pointer is inside", () => {
    const { engine, position } = make(5);
    engine.start();
    engine.pointerEnter();
    vi.advanceTimersByTime(2000 + DWELL * 3);
    expect(position()).toBe(0);
    expect(engine.getState().playing).toBe(false);
  });

  it("lets a move that has begun finish, then stays put", () => {
    const { engine, position } = make(5);
    engine.start();
    vi.advanceTimersByTime(DWELL + 100);
    engine.pointerEnter();
    vi.advanceTimersByTime(MOVE_DONE + 5000);
    expect(position()).toBe(1);
  });

  it("a cursor move right moves the slides right (position down), left moves them left (up)", () => {
    const { engine, position } = make(5);
    engine.pointerEnter();
    engine.pointerMove(100, 200);
    expect(position()).toBeCloseTo(-0.6, 5); // 100 / 200 * 1.2
    engine.pointerMove(-200, 200);
    expect(position()).toBeCloseTo(0.6, 5);
    expect(engine.getState().phase).toBe("scrub");
  });

  it("ignores movement before the pointer has entered", () => {
    const { engine, position } = make(5);
    engine.pointerMove(100, 200);
    expect(position()).toBe(0);
  });

  it("scrubs across the loop in both directions", () => {
    const { engine } = make(3);
    engine.pointerEnter();
    engine.pointerMove(300, 100); // 3.6 slides to the right
    expect(engine.getState().position).toBeCloseTo(-3.6, 5);
    expect(engine.getState().centre).toBe(mod(Math.round(-3.6), 3));
    engine.pointerMove(-600, 100);
    expect(engine.getState().position).toBeCloseTo(3.6, 5);
  });

  it("settles on the nearest slide 350ms after the cursor stops", () => {
    const { engine, position } = make(5);
    engine.pointerEnter();
    engine.pointerMove(-150, 200); // +0.9
    vi.advanceTimersByTime(349);
    expect(position()).toBeCloseTo(0.9, 5);
    vi.advanceTimersByTime(1 + 400 + 40);
    expect(position()).toBe(1);
    expect(engine.getState().phase).toBe("idle");
  });

  it("keeps waiting while the cursor keeps moving", () => {
    const { engine, position } = make(5);
    engine.pointerEnter();
    for (let i = 0; i < 6; i += 1) {
      engine.pointerMove(-10, 200);
      vi.advanceTimersByTime(300);
    }
    expect(position()).toBeCloseTo(0.36, 5);
    expect(engine.getState().phase).toBe("scrub");
  });

  it("resumes autoplay about 800ms after the pointer leaves", () => {
    const { engine, position } = make(5);
    engine.start();
    engine.pointerEnter();
    engine.pointerMove(-150, 200);
    engine.pointerLeave();
    vi.advanceTimersByTime(400 + 40);
    expect(position()).toBe(1); // settled on the nearest slide
    vi.advanceTimersByTime(799 - 440);
    expect(position()).toBe(1);
    vi.advanceTimersByTime(440 + MOVE_DONE);
    expect(position()).toBe(2);
  });

  it("resumes 800ms after leaving even when nothing was scrubbed", () => {
    const { engine, position } = make(5);
    engine.start();
    engine.pointerEnter();
    vi.advanceTimersByTime(3000);
    engine.pointerLeave();
    vi.advanceTimersByTime(799);
    expect(position()).toBe(0);
    vi.advanceTimersByTime(1 + MOVE_DONE);
    expect(position()).toBe(1);
  });

  it("does not scrub with 1 item", () => {
    const { engine, position } = make(1);
    engine.pointerEnter();
    engine.pointerMove(100, 200);
    expect(position()).toBe(0);
  });
});

describe("touch", () => {
  it("follows the finger, lets go on the nearest slide and resumes after 3 seconds", () => {
    const { engine, position } = make(5);
    engine.start();
    engine.touchStart();
    engine.touchMove(-160, 200); // finger left: next slides
    expect(position()).toBeCloseTo(0.8, 5);
    engine.touchEnd(-160, 200);
    vi.advanceTimersByTime(400 + 40);
    expect(position()).toBe(1);
    vi.advanceTimersByTime(2999 - 440);
    expect(position()).toBe(1);
    vi.advanceTimersByTime(441 + MOVE_DONE);
    expect(position()).toBe(2);
  });

  it("a short flick still moves one slide, in the direction of the swipe", () => {
    const { engine, position } = make(5);
    engine.touchStart();
    engine.touchMove(60, 200);
    engine.touchEnd(60, 200); // finger right: previous
    vi.advanceTimersByTime(MOVE_DONE);
    expect(position()).toBe(-1);
  });

  it("a tiny touch does not move anything", () => {
    const { engine, position } = make(5);
    engine.touchStart();
    engine.touchMove(5, 200);
    engine.touchEnd(5, 200);
    vi.advanceTimersByTime(MOVE_DONE);
    expect(position()).toBeCloseTo(0, 5);
  });
});

describe("reduced motion", () => {
  it("has no autoplay and no hover scrub", () => {
    const { engine, position } = make(5, { reducedMotion: true });
    engine.start();
    vi.advanceTimersByTime(10_000);
    expect(position()).toBe(0);
    engine.pointerEnter();
    engine.pointerMove(-200, 200);
    expect(position()).toBe(0);
  });

  it("moves instantly with next, previous and a swipe", () => {
    const { engine, position } = make(5, { reducedMotion: true });
    engine.next();
    expect(position()).toBe(1);
    engine.prev();
    engine.prev();
    expect(position()).toBe(-1);
    engine.touchStart();
    engine.touchMove(-150, 200);
    expect(position()).toBe(-1); // does not follow the finger
    engine.touchEnd(-150, 200);
    expect(position()).toBe(0);
  });

  it("stops at once when reduced motion is switched on", () => {
    const { engine, position } = make(5);
    engine.start();
    vi.advanceTimersByTime(DWELL + 200);
    engine.setReducedMotion(true);
    vi.advanceTimersByTime(5000);
    expect(Number.isInteger(position())).toBe(true);
    const settled = position();
    vi.advanceTimersByTime(5000);
    expect(position()).toBe(settled);
  });
});

describe("destroy", () => {
  it("stops every timer", () => {
    const { engine, updates } = make(5);
    engine.start();
    engine.destroy();
    updates.length = 0;
    vi.advanceTimersByTime(10_000);
    expect(updates).toHaveLength(0);
  });
});

describe("what is drawn", () => {
  it("gives the centre slide full size and the neighbours 0.8 at 0.65 opacity", () => {
    expect(slideLook(0)).toEqual({ scale: 1, opacity: 1 });
    expect(slideLook(1).scale).toBeCloseTo(0.8, 5);
    expect(slideLook(-1).opacity).toBeCloseTo(0.65, 5);
    expect(slideLook(2).opacity).toBe(0);
    expect(slideLook(3).opacity).toBe(0);
  });

  it("interpolates smoothly with the distance from the centre", () => {
    const half = slideLook(0.5);
    expect(half.scale).toBeCloseTo(0.9, 5);
    expect(half.opacity).toBeCloseTo(0.825, 5);
    const between = slideLook(1.5);
    expect(between.opacity).toBeCloseTo(0.325, 5);
    expect(between.scale).toBeLessThan(0.8);
  });

  it("draws only the slides within two positions of the centre, however many items", () => {
    const slides = slidesToRender(250, 1000);
    expect(slides).toHaveLength(5);
    expect(slides.map((s) => s.k)).toEqual([248, 249, 250, 251, 252]);
    expect(slides.map((s) => s.role)).toEqual(["hidden", "side", "centre", "side", "hidden"]);
  });

  it("wraps item indexes, also backwards", () => {
    expect(slidesToRender(-1, 4).map((s) => s.index)).toEqual([1, 2, 3, 0, 1]);
    expect(slidesToRender(4, 4).map((s) => s.index)).toEqual([2, 3, 0, 1, 2]);
  });

  it("keeps slide keys stable while the track moves", () => {
    const keys = (position: number) => slidesToRender(position, 5).map((s) => s.k);
    expect(keys(0.2)).toEqual([-2, -1, 0, 1, 2]);
    expect(keys(0.6)).toEqual([-1, 0, 1, 2, 3]);
  });
});
