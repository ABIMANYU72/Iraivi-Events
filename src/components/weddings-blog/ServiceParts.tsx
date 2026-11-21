import { Check, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { contact, telHref, whatsappHref } from "@/config/contact";
import { enquiryHref } from "@/config/navigation";
import { weddings } from "@/config/weddings";
import { Scorecard } from "./Scorecard";
import styles from "./ServicePost.module.css";

/** Opening answer box: the first 80 to 100 words that answer the title. */
export function Answer({ children }: { children?: ReactNode }) {
  return (
    <aside className={styles.answer} data-section="z3.post.answer">
      <p className={styles.answerTag}>Quick answer</p>
      {children}
    </aside>
  );
}

export function CardGrid({ children, cols = "3" }: { children?: ReactNode; cols?: string }) {
  return (
    <div className={styles.cards} data-cols={cols}>
      {children}
    </div>
  );
}

export function Card({
  title,
  tag,
  tone = "teal",
  children,
}: {
  title: string;
  tag?: string;
  tone?: "teal" | "rose" | "flag";
  children?: ReactNode;
}) {
  return (
    <div className={styles.card} data-tone={tone}>
      {tag ? <span className={styles.cardTag}>{tag}</span> : null}
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

/** The three service levels side by side, like a menu. */
export function ServiceMenu({ children }: { children?: ReactNode }) {
  return (
    <div className={styles.menu} data-section="z3.post.levels">
      {children}
    </div>
  );
}

export function Level({
  name,
  promise,
  best,
  featured = false,
  children,
}: {
  name: string;
  promise: string;
  best: string;
  featured?: boolean;
  children?: ReactNode;
}) {
  return (
    <article className={styles.level} data-featured={featured}>
      {featured ? <span className={styles.badge}>Most complete</span> : null}
      <h3>{name}</h3>
      <p className={styles.promise}>{promise}</p>
      <div className={styles.included}>{children}</div>
      <p className={styles.best}>
        <Check aria-hidden="true" size={16} /> <strong>Best for:</strong> {best}
      </p>
    </article>
  );
}

/** Wraps a markdown table as the "what we do vs what you do" split table. */
export function SplitTable({ children }: { children?: ReactNode }) {
  return (
    <div className={styles.split} data-section="z3.post.split">
      {children}
    </div>
  );
}

export function Formula({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className={styles.formula}>
      <p className={styles.formulaTitle}>{title}</p>
      {children}
    </div>
  );
}

/** Marks a figure or claim that only the business can supply. Shown plainly, never filled with a guess. */
export function Pending({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <div className={styles.pending} data-testid="pending-input">
      <p className={styles.pendingTag}>{title ?? "To be confirmed"}</p>
      {children}
    </div>
  );
}

export function Steps({ children }: { children?: ReactNode }) {
  return <ol className={styles.steps}>{children}</ol>;
}

export function Step({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <li>
      <h3>{title}</h3>
      <div>{children}</div>
    </li>
  );
}

export { Scorecard };

export function FaqList({ items }: { items: Array<{ q: string; a: string }> }) {
  return (
    <div className={styles.faq} data-section="z3.post.faq">
      {items.map((item, index) => (
        <details key={item.q} name="post-faq" open={index === 0}>
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

const DEFAULT_TRUST_POINTS = [
  "Clear communication with the family.",
  "Transparent quotations and agreed responsibilities.",
  "Coordination of the services included in the booking.",
  "Respect for family preferences and traditional customs.",
  "Attention to guest arrangements and wedding schedules.",
  "A clear point of contact throughout the agreed planning process.",
];

export function TrustBox({
  intro = "Choosing a wedding planner means trusting someone with important arrangements for a significant family occasion. Our commitment is built around:",
  points = DEFAULT_TRUST_POINTS,
}: {
  intro?: string;
  points?: string[];
}) {
  return (
    <section className={styles.trust} aria-labelledby="trust-heading" data-section="z3.post.trust">
      <h2 id="trust-heading">Why families trust Iraivi Events</h2>
      <p>{intro}</p>
      <ul>
        {points.map((point) => (
          <li key={point}>
            <Check aria-hidden="true" size={18} /> {point}
          </li>
        ))}
      </ul>
      <Pending title="Proof points to add">
        Verified years of experience, number of weddings managed, genuine customer testimonials and
        event photographs (with family permission) will be published here once confirmed from our
        records.
      </Pending>
    </section>
  );
}

export function CtaBox({
  heading = "Planning a wedding in Mayiladuthurai or Thirukadaiyur?",
  body = "You do not have to organise every wedding arrangement on your own. Speak with Iraivi Events about your wedding date, guest count, venue preferences and planning requirements.",
  strong = "Request your free consultation call.",
}: {
  heading?: string;
  body?: string;
  strong?: string;
}) {
  return (
    <section className={styles.cta} aria-labelledby="cta-heading" data-section="z3.post.cta">
      <h2 id="cta-heading">{heading}</h2>
      <p>{body}</p>
      <p className={styles.ctaStrong}>{strong}</p>
      <div className={styles.ctaButtons}>
        <a className={styles.wa} href={whatsappHref(weddings.whatsappMessage)}>
          <MessageCircle aria-hidden="true" size={20} /> WhatsApp us
        </a>
        <a className={styles.call} href={telHref}>
          <Phone aria-hidden="true" size={20} /> Call {contact.phoneDisplay}
        </a>
        <Link className={styles.enquire} href={enquiryHref("weddings")}>
          Send an enquiry
        </Link>
      </div>
    </section>
  );
}

export function AuthorBox({ name }: { name: string }) {
  return (
    <aside className={styles.author} data-section="z3.post.author">
      <span className={styles.avatar} aria-hidden="true">
        {name.charAt(0)}
      </span>
      <div>
        <p className={styles.authorName}>Written by {name}</p>
        <p>Iraivi Events, Mayiladuthurai · 15+ years of experience</p>
        <p className={styles.authorPending}>Author photograph to be added.</p>
      </div>
    </aside>
  );
}
