import {
  ArrowUpRight,
  Clock,
  Globe2,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeader } from "@/components/sections/SectionHeader";
import { Heading } from "@/components/ui/Heading";
import { Section } from "@/components/ui/Section";
import { VisuallyHidden } from "@/components/ui/VisuallyHidden";
import { DIRECTIONS_URL, MapCard, OPEN_URL } from "@/components/zone1/MapCard";
import { contact, telHref, whatsappHref } from "@/config/contact";
import styles from "./WhereWeWork.module.css";

/** For families planning from far away, then from another city */
const REMOTE_ICONS = [Globe2, MessageCircle];

type WhereWeWorkProps = {
  /** Section ID from docs/Content.md */
  section: string;
  id: string;
  heading: string;
  intro: string;
  remote: string[];
  labels: {
    visit: string;
    address: string;
    hours: string;
    call: string;
    whatsapp: string;
  };
  map: { title: string; button: string; note: string; directions: string; open: string };
};

/**
 * "Where we work": the intro, two notes for families far away, then one location panel with the
 * contact details on maroon joined to the Contact page's map. The details sit beside the map, never
 * on it, so nothing can overlap. Address, hours and numbers come from the contact settings.
 */
export function WhereWeWork({
  section,
  id,
  heading,
  intro,
  remote,
  labels,
  map,
}: WhereWeWorkProps) {
  const [street, landmark, town, region] = contact.addressLines;
  return (
    <Section variant="ivory" labelledBy={id} dataSection={section}>
      <SectionHeader id={id} heading={heading} subheading={intro} />

      <ul className={styles.notes}>
        {remote.map((text, index) => {
          const Icon = REMOTE_ICONS[index % REMOTE_ICONS.length] ?? Globe2;
          return (
            <Reveal as="li" key={text} delay={index * 110} className={styles.note}>
              <span className={styles.noteIcon}>
                <Icon aria-hidden="true" size={22} />
              </span>
              <p>{text}</p>
            </Reveal>
          );
        })}
      </ul>

      <div className={styles.panel}>
        <div className={`theme-on-primary ${styles.details}`}>
          <p className={styles.eyebrow}>{labels.visit}</p>
          <Heading level={3} className={styles.town}>
            {town}
          </Heading>

          <dl className={styles.rows}>
            <div className={styles.row}>
              <dt>
                <MapPin aria-hidden="true" size={20} />
                <VisuallyHidden>{labels.address}</VisuallyHidden>
              </dt>
              <dd>
                <address>
                  <span>{street},</span>
                  <span>{landmark},</span>
                  <span>
                    {town}, {region}
                  </span>
                </address>
              </dd>
            </div>
            <div className={styles.row}>
              <dt>
                <Clock aria-hidden="true" size={20} />
                <VisuallyHidden>{labels.hours}</VisuallyHidden>
              </dt>
              <dd>
                {/* The days on one line, the times on the next */}
                {contact.hours.split(", ").map((part) => (
                  <span key={part}>{part}</span>
                ))}
              </dd>
            </div>
          </dl>

          <a href={telHref} className={`btn-shine ${styles.call}`}>
            <span className={styles.callIcon}>
              <Phone aria-hidden="true" size={22} />
            </span>
            <span className={styles.callText}>
              <span className={styles.callLabel}>{labels.call}</span>
              <span className={styles.number}>{contact.phoneDisplay}</span>
            </span>
          </a>

          <ul className={styles.actions}>
            <li>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" size={18} />
                {labels.whatsapp}
              </a>
            </li>
            <li>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                <Navigation aria-hidden="true" size={18} />
                {map.directions}
              </a>
            </li>
            <li className={styles.wide}>
              <a href={OPEN_URL} target="_blank" rel="noopener noreferrer">
                {map.open}
                <ArrowUpRight aria-hidden="true" size={18} />
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.map}>
          <MapCard
            bare
            src={contact.mapEmbedUrl}
            title={map.title}
            buttonLabel={map.button}
            note={map.note}
          />
        </div>
      </div>
    </Section>
  );
}
