/** The geometry of the Our Story branch and the choice of the chapter being read. No DOM here. */

export type Point = { x: number; y: number };
export type Piece = { d: string; width: number };
export type Leaf = Point & { angle: number; tone: "gold" | "olive" };

type Cubic = [Point, Point, Point, Point];

/** Catmull-Rom through the points, written as cubic Bezier curves */
export function toCubics(points: Point[]): Cubic[] {
  return points.slice(0, -1).map((p1, i) => {
    const p0 = points[i - 1] ?? p1;
    const p2 = points[i + 1]!;
    const p3 = points[i + 2] ?? p2;
    return [
      p1,
      { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 },
      { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 },
      p2,
    ];
  });
}

function pointOn([a, b, c, d]: Cubic, t: number): Point {
  const u = 1 - t;
  const mix = (key: "x" | "y") =>
    u * u * u * a[key] + 3 * u * u * t * b[key] + 3 * u * t * t * c[key] + t * t * t * d[key];
  return { x: mix("x"), y: mix("y") };
}

const round = (value: number) => Math.round(value * 10) / 10;

/**
 * The branch hanging through one node per chapter. A stroke cannot taper, so the curve is cut into
 * short pieces, each a little thinner than the one above. Leaves are spread along it, away from the
 * nodes.
 */
export function buildBranch(
  nodes: Point[],
  box: { centre: number; height: number },
  options: { leaves: number; thick: number; thin: number },
): { pieces: Piece[]; leaves: Leaf[] } {
  if (nodes.length === 0 || box.height <= 0) return { pieces: [], leaves: [] };
  const points = [{ x: box.centre, y: 0 }, ...nodes, { x: box.centre, y: box.height }];
  const cubics = toCubics(points);
  const steps = 14;
  const samples = cubics.flatMap((cubic, i) =>
    Array.from({ length: steps }, (_, s) => pointOn(cubic, (s + (i === 0 ? 0 : 1)) / steps)),
  );
  samples.splice(steps, 0, pointOn(cubics[0]!, 1));

  const pieces = samples.slice(1).map((end, i) => {
    const start = samples[i]!;
    const along = (start.y + end.y) / 2 / box.height;
    return {
      d: `M${round(start.x)} ${round(start.y)}L${round(end.x)} ${round(end.y)}`,
      width: round(options.thick - (options.thick - options.thin) * along),
    };
  });

  const leaves = Array.from({ length: options.leaves }, (_, i) => {
    let y = ((i + 0.5) / options.leaves) * box.height;
    // A leaf is never hidden behind a numbered node
    const near = nodes.find((node) => Math.abs(node.y - y) < 44);
    if (near) y = near.y + (y < near.y ? -44 : 44);
    const closest = samples.reduce((best, p) =>
      Math.abs(p.y - y) < Math.abs(best.y - y) ? p : best,
    );
    return {
      ...closest,
      // Hanging to the left, away from the cards, at two alternating slopes
      angle: i % 2 === 0 ? 142 : 108,
      tone: i % 2 === 0 ? ("olive" as const) : ("gold" as const),
    };
  });

  return { pieces, leaves };
}

type ReadingInput = {
  /** Vertical centre of each chapter, measured from the top of the list */
  centres: number[];
  /** Height of the list */
  height: number;
  /** Where the list and the section's bottom edge are in the window now */
  listTop: number;
  sectionBottom: number;
  viewport: number;
  focusRatio: number;
};

/**
 * Which chapter is being read, and how far down the branch has grown. The chapter nearest the focus
 * line is active. The last chapter may never reach that line before the section ends, so over the
 * last half screen the line slides down to meet it: every chapter still gets its turn, and the last
 * one is lit when the bottom of the section is reached.
 */
export function readingState(input: ReadingInput): { active: number; reach: number } {
  const { centres, height, listTop, sectionBottom, viewport, focusRatio } = input;
  const focus = viewport * focusRatio;
  const last = centres.length - 1;
  const atBottom = sectionBottom <= viewport + 1;
  // Where the last centre sits in the window at the moment the section's bottom arrives
  const tail = sectionBottom - listTop - (centres[last] ?? 0);
  const shortfall = Math.max(0, viewport - tail - focus);
  const approach = Math.min(1, Math.max(0, 1 - (sectionBottom - viewport) / (viewport * 0.5)));
  const line = focus + shortfall * approach - listTop;

  let active = 0;
  centres.forEach((centre, i) => {
    if (Math.abs(centre - line) < Math.abs(centres[active]! - line)) active = i;
  });
  return {
    active: atBottom ? last : active,
    reach: atBottom ? height : Math.min(height, Math.max(0, line)),
  };
}
