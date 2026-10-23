"use client";

import { useRef, useState, type CSSProperties } from "react";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { KolamTile } from "@/components/graphics/KolamTile";
import { RingsInterlock } from "@/components/graphics/RingsInterlock";
import { StepIllustration } from "@/components/graphics/StepIllustrations";
import { GlowPulse } from "@/components/motion/GlowPulse";
import { useRevealOnView } from "@/components/motion/useInViewState";
import { useScrollProgress } from "@/components/motion/useScrollProgress";
import { Container } from "@/components/ui/Container";
import { OrnamentHeading } from "@/components/ui/OrnamentHeading";
import { LotusMark } from "@/components/ui/ornaments/LotusMark";
import { SprigDivider } from "@/components/ui/ornaments/SprigDivider";
import { WaveBand } from "@/components/ui/ornaments/WaveBand";
import type { ZoneId } from "@/config/zones";
import styles from "./NextSteps.module.css";

type NextStepsProps = {
  /** Section ID from docs/Content.md, for example "z1.contact.form.next" */
  section: string;
  id: string;
  heading: string;
  steps: string[];
  zone: ZoneId;
};

/** The wavy dashed path between the three markers (the viewBox is stretched to the row). */
const PATH_WIDTH = 1000;
const PATH_HEIGHT = 40;
const PATH = "M166.67 20C250 2 416 38 500 20S750 2 833.33 20";
const PATH_TO_RINGS = `${PATH}S900 36 935 20`;

/**
 * "What happens next": its own full-width sandal section between the form and the map. Three step
 * cards in a row on desktop, each with a large outlined numeral behind it and a round
 * illustration on top, joined by a dashed gold path with a marker per step; on small screens a
 * vertical stepper with the path down the left. The path draws itself, the cards rise in turn and
 * the illustrations pop in when the section scrolls into view; with reduced motion all of it is
 * simply there. The markers light up as the reader scrolls (Zone 2 adds a small diya that
 * travels along the path and lights each step when it arrives).
 */
export function NextSteps({ section, id, heading, steps, zone }: NextStepsProps) {
  const revealRef = useRevealOnView<HTMLElement>({ rootMargin: "0px 0px -15% 0px" });
  const pathRef = useRef<SVGPathElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const diyaRef = useRef<HTMLSpanElement>(null);
  // How many steps are lit. All of them until the script knows where the reader is (no script,
  // reduced motion), then it follows the scroll.
  const [lit, setLit] = useState(steps.length);

  const listRef = useScrollProgress<HTMLOListElement>((progress) => {
    const last = Math.max(1, steps.length - 1);
    const along = Math.min(1, progress * 1.4);
    setLit(progress <= 0 ? 0 : Math.min(steps.length, Math.floor(along * last + 1e-6) + 1));
    const path = pathRef.current;
    const rail = railRef.current;
    const diya = diyaRef.current;
    if (zone === "milestone" && path && rail && diya && rail.clientWidth > 0) {
      const point = path.getPointAtLength(along * path.getTotalLength());
      const x = (point.x * rail.clientWidth) / PATH_WIDTH;
      const y = (point.y * rail.clientHeight) / PATH_HEIGHT;
      diya.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }
  });

  return (
    <section
      ref={revealRef}
      className={styles.section}
      aria-labelledby={id}
      data-section={section}
      data-zone-layout={zone}
      data-state="visible"
    >
      <div className={styles.wave} aria-hidden="true">
        <WaveBand variant="soft" />
      </div>
      <Container>
        <OrnamentHeading id={id}>{heading}</OrnamentHeading>
        {zone === "weddings" ? <SprigDivider className={styles.sprigDivider} /> : null}

        <div className={styles.track}>
          <div ref={railRef} className={styles.rail} aria-hidden="true">
            <svg
              className={styles.railSvg}
              viewBox={`0 0 ${PATH_WIDTH} ${PATH_HEIGHT}`}
              preserveAspectRatio="none"
              focusable="false"
            >
              <path
                ref={pathRef}
                d={zone === "weddings" ? PATH_TO_RINGS : PATH}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray="2 9"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span className={styles.cover} />
            {zone === "milestone" ? (
              <span ref={diyaRef} className={styles.diya}>
                <DiyaGlow size={36} />
              </span>
            ) : null}
          </div>

          <ol ref={listRef} className={styles.steps}>
            {steps.map((text, index) => {
              const isLit = index < lit;
              return (
                <li
                  key={text}
                  className={styles.step}
                  data-lit={isLit}
                  style={{ "--i": index } as CSSProperties}
                >
                  <span className={styles.marker} data-lit={isLit}>
                    {zone === "main" ? <LotusMark size={22} /> : null}
                    {zone === "weddings" ? <span className={styles.digit}>{index + 1}</span> : null}
                    {zone === "milestone" ? (
                      isLit ? (
                        <GlowPulse spread={2.8} seconds={4}>
                          <span className={styles.node} />
                        </GlowPulse>
                      ) : (
                        <span className={styles.node} />
                      )
                    ) : null}
                  </span>
                  <div className={styles.card}>
                    <span className={styles.numeral} aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {zone === "milestone" ? (
                      <span className={styles.kolam} aria-hidden="true">
                        <KolamTile size={28} opacity={1} />
                      </span>
                    ) : null}
                    <span className={styles.illus}>
                      <StepIllustration index={index} className={styles.illusSvg} />
                    </span>
                    <p className={styles.text}>{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          {zone === "weddings" ? (
            <div className={styles.rings} aria-hidden="true">
              <RingsInterlock size={96} />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
