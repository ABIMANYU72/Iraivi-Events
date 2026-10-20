import styles from "./GopuramSkyline.module.css";

type Layer = 1 | 2 | 3;

type GopuramSkylineProps = {
  /** One layer (for separate parallax speeds) or "all" three stacked. Layer 1 is the farthest. */
  layer?: Layer | "all";
  className?: string;
};

/**
 * A stepped temple tower. Each tier is a slim body under a wider cornice, with a small gap
 * between tiers so the steps read clearly; the top is a vaulted roof with three finials.
 */
function tower(cx: number, baseY: number, baseW: number, tiers: number, tierH: number): string {
  let d = "";
  let width = baseW;
  let y = baseY;
  for (let i = 0; i < tiers; i += 1) {
    const body = width * 0.88;
    const cornice = Math.max(2, tierH * 0.22);
    // cornice slab, then the body above it, leaving a 1px gap before the next cornice
    d += `M${cx - width / 2} ${y}H${cx + width / 2}V${y - cornice}H${cx - width / 2}Z`;
    d += `M${cx - body / 2} ${y - cornice}H${cx + body / 2}V${y - tierH + 1}H${cx - body / 2}Z`;
    y -= tierH;
    width *= 0.86;
  }
  const rx = width / 2;
  d += `M${cx - rx} ${y}A${rx} ${tierH * 1.2} 0 0 1 ${cx + rx} ${y}Z`;
  const finialY = y - tierH * 1.2;
  for (const dx of [-rx * 0.55, 0, rx * 0.55]) {
    d += `M${cx + dx - 1.6} ${finialY + 3}h3.2v-8h-3.2ZM${cx + dx - 3.2} ${finialY - 5}a3.2 3.2 0 1 1 6.4 0Z`;
  }
  return d;
}

/** A low shrine: a plinth, a small tower and a door arch cut out of the wall below. */
function shrine(cx: number, baseY: number, width: number): string {
  return (
    `M${cx - width / 2} ${baseY}V${baseY - 26}H${cx + width / 2}V${baseY}Z` +
    tower(cx, baseY - 26, width * 0.8, 3, 9)
  );
}

const LAYERS: Record<Layer, string> = {
  1: [
    tower(120, 240, 90, 5, 10),
    tower(380, 240, 70, 4, 10),
    tower(640, 240, 100, 6, 9),
    tower(930, 240, 80, 5, 10),
    tower(1190, 240, 96, 5, 11),
    tower(1390, 240, 64, 4, 10),
  ].join(""),
  2: [
    "M0 240V224H1440V240Z",
    tower(210, 224, 120, 6, 13),
    tower(560, 224, 100, 5, 13),
    tower(900, 224, 112, 6, 13),
    tower(1250, 224, 120, 6, 13),
  ].join(""),
  3: [
    "M0 240V214H1440V240Z",
    tower(720, 214, 200, 9, 15),
    tower(430, 214, 140, 6, 14),
    tower(1010, 214, 140, 6, 14),
    shrine(200, 214, 64),
    shrine(1240, 214, 64),
  ].join(""),
};

function LayerSvg({ layer }: { layer: Layer }) {
  return (
    <svg
      className={`${styles.layer} ${styles[`layer${layer}`]}`}
      viewBox="0 0 1440 240"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <path d={LAYERS[layer]} fill="currentColor" />
    </svg>
  );
}

/**
 * Temple-tower silhouettes in three depths, for the Zone 2 hero. Colours come from tokens (gold,
 * maroon, deep maroon) with their own opacity, so they stay behind the text.
 */
export function GopuramSkyline({ layer = "all", className }: GopuramSkylineProps) {
  if (layer !== "all") {
    return (
      <div className={`${styles.skyline} ${className ?? ""}`}>
        <LayerSvg layer={layer} />
      </div>
    );
  }
  return (
    <div className={`${styles.skyline} ${className ?? ""}`}>
      <LayerSvg layer={1} />
      <LayerSvg layer={2} />
      <LayerSvg layer={3} />
    </div>
  );
}
