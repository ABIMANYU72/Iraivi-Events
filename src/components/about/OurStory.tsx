"use client";

import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { buildBranch, readingState, type Leaf, type Piece } from "./storyBranch";
import styles from "./OurStory.module.css";

/* ---- Things to tune ---- */
/** The reading line, as a share of the window height */
const FOCUS_LINE_RATIO = 0.45;
/** How faint a chapter is while another is being read (never below 0.35) */
const DIM_OPACITY = 0.38;
const DIM_OPACITY_PHONE = 0.5;
/** How far the branch swings to each side of the rail's middle, in pixels */
const S_AMPLITUDE = { desktop: 12, tablet: 8, phone: 5 };
const LEAF_COUNT = 7;
/** Branch thickness at the top and at the bottom, in pixels */
const BRANCH_WIDTH = { thick: 6.5, thin: 2.5 };

type OurStoryProps = {
  /** Section ID from docs/Content.md, for example "z1.about.story" */
  section: string;
  /** Anchor the hero's "Read our story" button scrolls to */
  anchor: string;
  eyebrow: string;
  heading: string;
  intro: string;
  chapters: Array<{ title: string; text: string[] }>;
};

type Branch = { width: number; height: number; pieces: Piece[]; leaves: Leaf[] };

/**
 * "Our story" as chapters growing off a hanging branch. The chapter near the reading line is lit and
 * the branch grows down with the reader. The server sends every chapter fully visible with a plain
 * branch; dimming, growing and the pop-up only start once the browser has taken over, and with
 * reduced motion nothing is dimmed or moved. Scrolling only reads one rectangle and writes
 * attributes, so nothing re-renders or re-measures while the page moves.
 */
export function OurStory({ section, anchor, eyebrow, heading, intro, chapters }: OurStoryProps) {
  const listRef = useRef<HTMLOListElement>(null);
  const revealRef = useRef<SVGRectElement>(null);
  const clipId = `story-clip-${useId().replace(/:/g, "")}`;
  const [branch, setBranch] = useState<Branch | null>(null);

  useEffect(() => {
    const list = listRef.current;
    const reveal = revealRef.current;
    const host = list?.closest("section");
    if (!list || !reveal || !host || typeof ResizeObserver === "undefined") return;
    const items = Array.from(list.querySelectorAll<HTMLElement>(":scope > li"));
    const motion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let layout: Array<{ top: number; centre: number }> = [];
    let height = 0;
    let frame = 0;
    let focused: number | null = null;

    const update = () => {
      frame = 0;
      if (layout.length === 0) return;
      const listBox = list.getBoundingClientRect();
      const sectionBottom = host.getBoundingClientRect().bottom;
      const viewport = window.innerHeight;
      const state = readingState({
        centres: layout.map((item) => item.centre),
        height,
        listTop: listBox.top,
        sectionBottom,
        viewport,
        focusRatio: FOCUS_LINE_RATIO,
      });
      const active = focused ?? state.active;
      items.forEach((item, i) => {
        item.dataset.active = String(i === active);
        item.dataset.reached = String(i <= active);
        // Popped out of the branch once, and never hidden again
        if (i === active || listBox.top + layout[i]!.top < viewport * 0.88) {
          item.dataset.shown = "true";
        } else if (!item.dataset.shown) {
          item.dataset.shown = "false";
        }
      });
      reveal.setAttribute("height", String(motion?.matches ? height : state.reach));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Layout positions (offsets ignore the cards' transforms), read only when the size changes
    const measure = () => {
      height = list.offsetHeight;
      const width = list.offsetWidth;
      const nodes: Array<{ x: number; y: number }> = [];
      let centre = 0;
      layout = items.map((item) => {
        const node = item.querySelector<HTMLElement>("[data-node]")!;
        const rail = item.querySelector<HTMLElement>("[data-rail]")!;
        const middle = item.offsetTop + item.offsetHeight / 2;
        centre = rail.offsetLeft;
        nodes.push({ x: node.offsetLeft + node.offsetWidth / 2, y: middle });
        return { top: item.offsetTop, centre: middle };
      });
      const narrow = items[0]?.offsetWidth ? items[0].offsetWidth < 500 : false;
      setBranch({
        width,
        height,
        ...buildBranch(
          nodes,
          { centre, height },
          {
            leaves: LEAF_COUNT,
            thick: narrow ? BRANCH_WIDTH.thick - 1.5 : BRANCH_WIDTH.thick,
            thin: narrow ? BRANCH_WIDTH.thin - 0.5 : BRANCH_WIDTH.thin,
          },
        ),
      });
      list.dataset.motion = motion?.matches ? "reduced" : "full";
      if (!list.dataset.enhanced) {
        // What is already on screen or above it appears without playing the pop-up
        const listTop = list.getBoundingClientRect().top;
        items.forEach((item, i) => {
          item.dataset.shown = String(listTop + layout[i]!.top < window.innerHeight * 0.88);
        });
      }
      update();
      list.dataset.enhanced = "true";
    };

    const onFocusIn = (event: FocusEvent) => {
      const index = items.findIndex((item) => item.contains(event.target as Node));
      focused = index < 0 ? null : index;
      schedule();
    };
    // Leaving the card, or scrolling by hand, gives the choice back to the reading line
    const release = () => {
      focused = null;
      schedule();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(list);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    list.addEventListener("focusin", onFocusIn);
    list.addEventListener("focusout", release);
    motion?.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
      list.removeEventListener("focusin", onFocusIn);
      list.removeEventListener("focusout", release);
      motion?.removeEventListener("change", measure);
    };
  }, [chapters]);

  const tuning = {
    "--dim": DIM_OPACITY,
    "--dim-phone": DIM_OPACITY_PHONE,
    "--amp-desktop": `${S_AMPLITUDE.desktop}px`,
    "--amp-tablet": `${S_AMPLITUDE.tablet}px`,
    "--amp-phone": `${S_AMPLITUDE.phone}px`,
  } as CSSProperties;

  return (
    <Section
      id={anchor}
      variant="sandal"
      dataSection={section}
      labelledBy="about-story-title"
      className={styles.section}
    >
      <header className={styles.head}>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <Heading level={2} id="about-story-title">
          {heading}
        </Heading>
        <p className={styles.intro}>{intro}</p>
      </header>

      <div className={styles.story} style={tuning}>
        <svg
          className={styles.branch}
          viewBox={branch ? `0 0 ${branch.width} ${branch.height}` : undefined}
          aria-hidden="true"
          focusable="false"
          data-branch=""
        >
          <defs>
            <linearGradient
              id={`${clipId}-bark`}
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="0"
              y2={branch?.height ?? 1}
            >
              <stop offset="0" className={styles.barkTop} />
              <stop offset="0.55" className={styles.barkMiddle} />
              <stop offset="1" className={styles.barkEnd} />
            </linearGradient>
            <clipPath id={clipId}>
              <rect ref={revealRef} x="-100" y="0" width="100%" height="100%" />
            </clipPath>
          </defs>
          {branch ? (
            <>
              <g className={styles.ghost}>
                <BranchShape branch={branch} paint={`url(#${clipId}-bark)`} />
              </g>
              <g clipPath={`url(#${clipId})`}>
                <BranchShape branch={branch} paint={`url(#${clipId}-bark)`} />
              </g>
            </>
          ) : null}
        </svg>

        <ol ref={listRef} className={styles.list}>
          {chapters.map((chapter, index) => (
            <li key={chapter.title} className={styles.item}>
              <span className={styles.rail} data-rail="" aria-hidden="true" />
              {/* The plain branch of the server's page, one length per chapter */}
              <svg
                className={styles.stem}
                viewBox="0 0 4 100"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d={`M2 0C2 25 ${index % 2 === 0 ? 1 : 3} 25 ${index % 2 === 0 ? 1 : 3} 50S2 75 2 100`}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <svg className={styles.twig} aria-hidden="true" focusable="false">
                <line x1="0" y1="50%" x2="100%" y2="50%" className={styles.twigGhost} />
                <line
                  x1="0"
                  y1="50%"
                  x2="100%"
                  y2="50%"
                  pathLength={1}
                  className={styles.twigLine}
                />
              </svg>
              <span className={styles.node} data-node="" aria-hidden="true">
                <span className={styles.numeral}>{index + 1}</span>
              </span>
              <div className={styles.pop}>
                {/* Focusable, so a keyboard reader can step through and light each chapter */}
                <article className={styles.card} tabIndex={0}>
                  <Heading level={3} size={3}>
                    {chapter.title}
                  </Heading>
                  {chapter.text.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </article>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** The bark, then the mango leaves, each swaying slowly from its stalk */
function BranchShape({ branch, paint }: { branch: Branch; paint: string }) {
  return (
    <>
      <g stroke={paint} strokeLinecap="round" fill="none">
        {branch.pieces.map((piece) => (
          <path key={piece.d} d={piece.d} strokeWidth={piece.width} />
        ))}
      </g>
      {branch.leaves.map((leaf, index) => (
        <g
          key={index}
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.angle})`}
          className={styles.leafPlace}
        >
          <g
            className={styles.leaf}
            data-tone={leaf.tone}
            style={{ "--i": index } as CSSProperties}
          >
            <path d="M0 0l5 0" className={styles.stalk} />
            <path d="M4 0C11-10 25-11 38 1C26 5 13 10 4 0Z" className={styles.blade} />
            <path d="M5 0Q20-2 35 1" className={styles.rib} />
          </g>
        </g>
      ))}
    </>
  );
}
