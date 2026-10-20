import type { SVGProps } from "react";
import styles from "./graphics.module.css";

export type SceneLayer = "all" | "back" | "mid" | "front";

type SceneFamilyBlessingProps = {
  /** Draw only one depth layer, so a page can move the layers at different speeds */
  layer?: SceneLayer;
  className?: string;
};

type Tone = string | undefined;

type ShapeProps = Omit<SVGProps<SVGPathElement>, "d"> & {
  d: string;
  /** Colour token class from graphics.module.css */
  tone: Tone;
  /** Draw an outline instead of a fill */
  line?: number;
};

/** A path coloured by a token class: filled, or an outline when `line` is its width. */
function Shape({ d, tone, line, ...rest }: ShapeProps) {
  const paint = line
    ? { fill: "none", stroke: "currentColor", strokeWidth: line }
    : { fill: "currentColor" };
  return <path d={d} className={tone} {...paint} {...rest} />;
}

type PersonProps = { x: number; y: number; scale?: number; body: Tone; hair: Tone; bun?: boolean };

/** A person seen from behind: a bell-shaped body and a round head. No face, by design. */
function Person({
  x,
  y,
  scale = 1,
  body,
  hair,
  bun = false,
  lean = 0,
}: PersonProps & { lean?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${scale})`}>
      <Shape
        d="M-22 -62C-27 -62 -31 -55 -31 -42L-27 0H27L31 -42C31 -55 27 -62 22 -62Z"
        tone={body}
      />
      <Shape d="M-29 -40H29" tone={styles.accent} line={2} opacity={0.8} />
      <circle cy="-77" r="14" className={hair} fill="currentColor" />
      {bun ? <circle cy="-93" r="6" className={hair} fill="currentColor" /> : null}
    </g>
  );
}

/** [x, y, rotation] of the petals falling in blessing */
const PETALS = [
  [248, 112, 20],
  [292, 92, -30],
  [338, 120, 40],
  [372, 100, -10],
  [270, 150, -40],
  [318, 166, 25],
  [226, 180, 15],
  [392, 160, -35],
] as const;

/**
 * An older couple, seen from behind, receiving their family's blessing under a lotus arch. Flat
 * shapes in token colours, no faces. Draw all layers together, or one depth layer at a time.
 */
export function SceneFamilyBlessing({ layer = "all", className }: SceneFamilyBlessingProps) {
  const show = (name: SceneLayer) => layer === "all" || layer === name;
  return (
    <svg
      className={className}
      viewBox="0 0 600 420"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
      focusable="false"
    >
      {show("back") ? (
        <g data-layer="back">
          <Shape d="M70 384V214C70 112 170 40 300 40s230 72 230 174v170Z" tone={styles.surface} />
          <Shape
            d="M92 384V218C92 130 180 64 300 64s208 66 208 154v166Z"
            tone={styles.background}
            opacity={0.92}
          />
          <Shape
            d="M70 384V214C70 112 170 40 300 40s230 72 230 174v170"
            tone={styles.accent}
            line={4}
          />
          <g className={styles.primary} fill="currentColor" transform="translate(300 78)">
            <path d="M0 0C-10 -10 -10 -26 0 -34 10 -26 10 -10 0 0Z" />
            <path d="M0 0C-16 -2 -26 -14 -28 -26 -12 -22 -2 -12 0 0Z" opacity="0.8" />
            <path d="M0 0C16 -2 26 -14 28 -26 12 -22 2 -12 0 0Z" opacity="0.8" />
          </g>
          <Shape
            d="M92 176Q200 236 300 176T508 176"
            tone={styles.accent}
            line={3}
            strokeDasharray="2 7"
            strokeLinecap="round"
          />
          {[44, 556].map((lx) => (
            <g key={lx}>
              <circle
                cx={lx}
                cy="262"
                r="30"
                className={styles.accent}
                fill="currentColor"
                opacity="0.18"
              />
              <Shape
                d={`M${lx - 3} 384V292M${lx - 14} 384H${lx + 14}`}
                tone={styles.primaryDark}
                line={5}
                strokeLinecap="round"
              />
              <Shape d={`M${lx - 14} 290c2 8 26 8 28 0Z`} tone={styles.primaryDark} />
              <Shape d={`M${lx} 262c6 8 8 14 0 22-8-8-6-14 0-22Z`} tone={styles.accent} />
            </g>
          ))}
        </g>
      ) : null}

      {show("mid") ? (
        <g data-layer="mid">
          <Person x={134} y={378} scale={1.42} body={styles.muted} hair={styles.text} />
          <Person x={204} y={380} scale={1.34} body={styles.primary} hair={styles.text} bun />
          <Person x={396} y={380} scale={1.38} body={styles.text} hair={styles.text} />
          <Person x={468} y={378} scale={1.3} body={styles.primaryDark} hair={styles.text} bun />
        </g>
      ) : null}

      {show("front") ? (
        <g data-layer="front">
          <rect
            x="0"
            y="384"
            width="600"
            height="36"
            className={styles.surface}
            fill="currentColor"
          />
          <Shape d="M0 384H600" tone={styles.accent} line={2} opacity={0.6} />
          <Person
            x={262}
            y={398}
            scale={1.6}
            body={styles.primaryDark}
            hair={styles.border}
            lean={3}
          />
          <Person
            x={340}
            y={398}
            scale={1.52}
            body={styles.primary}
            hair={styles.text}
            bun
            lean={-3}
          />
          <Person x={186} y={414} scale={0.95} body={styles.accent} hair={styles.text} />
          <Person x={420} y={414} scale={0.9} body={styles.accentText} hair={styles.text} bun />
          <g className={styles.accent} fill="currentColor">
            {PETALS.map(([px, py, rotation]) => (
              <ellipse
                key={px}
                cx={px}
                cy={py}
                rx="4"
                ry="8"
                opacity="0.9"
                transform={`rotate(${rotation} ${px} ${py})`}
              />
            ))}
          </g>
        </g>
      ) : null}
    </svg>
  );
}
