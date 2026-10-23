import type { CSSProperties, ReactNode } from "react";
import { DiyaGlow } from "@/components/graphics/DiyaGlow";
import { GarlandLine } from "@/components/graphics/GarlandLine";
import { GopuramSkyline } from "@/components/graphics/GopuramSkyline";
import { LeafSprigCorner } from "@/components/graphics/LeafSprigCorner";
import { LotusLine } from "@/components/graphics/LotusLine";
import { Heading } from "@/components/ui/Heading";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { contact } from "@/config/contact";
import type { ZoneId } from "@/config/zones";
import styles from "./DetailsPanel.module.css";

export type DetailCard = {
  id: string;
  label: string;
  icon: ReactNode;
  content: ReactNode;
  /** One short line under the label */
  hint?: string;
  /** Call and WhatsApp become the two tiles at the top; the rest are rows below them */
  emphasis?: boolean;
};

type DetailsPanelProps = {
  /** Section ID from docs/Content.md, for example "z1.contact.quick" */
  section: string;
  /** Names the list for assistive technology (the panel has no visible heading of its own) */
  label: string;
  followLabel: string;
  zone: ZoneId;
  /** The zone's frame: plain rounded, scalloped (Zone 2) or arched (Zone 3) */
  frame: "plain" | "scallop" | "arch";
  cards: DetailCard[];
};

/** The faint drawing behind the content, one per zone. Decorative. */
function Watermark({ zone }: { zone: ZoneId }) {
  if (zone === "milestone") {
    return (
      <div className={styles.watermark} data-mark="milestone" aria-hidden="true">
        <GopuramSkyline layer="all" className={styles.skyline} />
        <DiyaGlow size={96} className={styles.diya} />
      </div>
    );
  }
  if (zone === "weddings") {
    return (
      <div className={styles.watermark} data-mark="weddings" aria-hidden="true">
        <LeafSprigCorner corner="bottom-right" size={340} className={styles.sprig} />
        <div className={styles.garland}>
          <GarlandLine />
        </div>
      </div>
    );
  }
  return (
    <div className={styles.watermark} data-mark="main" aria-hidden="true">
      <LotusLine className={styles.lotus} strokeWidth={2} />
    </div>
  );
}

/**
 * The right-hand column of the Contact page: one deep-maroon panel with a thin gold border.
 * Call and WhatsApp are two tiles at the top, below them a clean list (email, visit, hours where
 * the zone has them) and, at the bottom, "Follow us" with round social icons. The panel fills the
 * height of the form card beside it; the rows share out any spare space. The zone's frame (arched
 * icon badges and a scalloped top edge in Zone 2, rose-gold borders and a teal hover in Zone 3)
 * comes from `frame` and `zone`.
 */
export function DetailsPanel({
  section,
  label,
  followLabel,
  zone,
  frame,
  cards,
}: DetailsPanelProps) {
  const tiles = cards.filter((card) => card.emphasis);
  const rows = cards.filter((card) => !card.emphasis);
  /** Position in the fade-up sequence (tiles, then rows, then Follow us), 40ms apart */
  const stagger = (index: number): CSSProperties => ({ "--i": index }) as CSSProperties;

  return (
    <div
      className={`${styles.panel} theme-on-primary`}
      data-section={section}
      data-frame={frame}
      data-zone-layout={zone}
    >
      <Watermark zone={zone} />
      <div className={styles.inner}>
        {tiles.length > 0 ? (
          <ul className={styles.tiles} aria-label={label} data-count={tiles.length}>
            {tiles.map((card, index) => (
              <li
                key={card.id}
                className={styles.tile}
                data-emphasis="true"
                data-card={card.id}
                style={stagger(index)}
              >
                <span className={styles.icon} data-size="lg">
                  {card.icon}
                </span>
                <Heading level={3} size={3} className={styles.label}>
                  {card.label}
                </Heading>
                {card.hint ? <p className={styles.hint}>{card.hint}</p> : null}
                <div className={styles.action}>{card.content}</div>
              </li>
            ))}
          </ul>
        ) : null}

        {rows.length > 0 ? (
          <ul className={styles.rows}>
            {rows.map((card, index) => (
              <li
                key={card.id}
                className={styles.row}
                data-emphasis="false"
                data-card={card.id}
                style={stagger(tiles.length + index)}
              >
                <span className={styles.icon}>{card.icon}</span>
                <div className={styles.text}>
                  <Heading level={3} size={3} className={styles.label}>
                    {card.label}
                  </Heading>
                  {card.hint ? <p className={styles.hint}>{card.hint}</p> : null}
                  <div className={styles.value}>{card.content}</div>
                </div>
              </li>
            ))}
          </ul>
        ) : null}

        {contact.social.length > 0 ? (
          <div className={styles.follow} style={stagger(tiles.length + rows.length)}>
            <p className={styles.followLabel}>{followLabel}</p>
            <div className={styles.social} role="group" aria-label={followLabel}>
              {contact.social.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className={styles.socialLink}
                >
                  <SocialIcon label={item.label} />
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
