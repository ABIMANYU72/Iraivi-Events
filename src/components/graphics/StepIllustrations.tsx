/**
 * The three "What happens next" illustrations, drawn for the Contact pages and the same in every
 * zone: an open letter with a small lotus, a phone with two speech bubbles, and a rolled plan with
 * a check mark. Each fills a 72px circle; colours are tokens, so the zones' accents carry through.
 * Decorative (the step text beside them says it all).
 */

type IllustrationProps = { className?: string };

const base = {
  viewBox: "0 0 72 72",
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

/** Step 1: an open envelope with a letter and a small lotus on it */
export function LetterIllustration({ className }: IllustrationProps) {
  return (
    <svg {...base} className={className}>
      {/* The open flap behind the letter */}
      <path
        d="M13 31 36 12l23 19Z"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      {/* The letter */}
      <rect
        x="19"
        y="16"
        width="34"
        height="30"
        rx="3"
        fill="var(--color-background)"
        stroke="var(--color-accent)"
        strokeWidth="2"
      />
      {/* A small lotus: three petals and a stem line */}
      <path d="M36 21c3.4 3 3.4 7.4 0 10.6-3.4-3.2-3.4-7.6 0-10.6Z" fill="var(--color-accent)" />
      <path
        d="M35.4 31.4c-1.2-3.6-4.6-5.4-8.4-5.2.2 3.6 3.4 6.2 8.4 5.2ZM36.6 31.4c1.2-3.6 4.6-5.4 8.4-5.2-.2 3.6-3.4 6.2-8.4 5.2Z"
        fill="var(--color-primary)"
        opacity="0.85"
      />
      <path d="M27 38h18" stroke="var(--color-accent)" strokeWidth="2" />
      {/* The envelope front */}
      <path
        d="M13 31 36 49l23-18v24a4 4 0 0 1-4 4H17a4 4 0 0 1-4-4Z"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <path
        d="m15 57 16-12M57 57 41 45"
        stroke="var(--color-primary)"
        strokeWidth="1.6"
        opacity="0.45"
      />
    </svg>
  );
}

/** Step 2: a phone with two speech bubbles */
export function PhoneIllustration({ className }: IllustrationProps) {
  return (
    <svg {...base} className={className}>
      {/* The phone */}
      <rect
        x="26"
        y="12"
        width="22"
        height="46"
        rx="5"
        fill="var(--color-background)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <path d="M33 17h8" stroke="var(--color-primary)" strokeWidth="2" />
      <circle cx="37" cy="53" r="1.8" fill="var(--color-primary)" />
      {/* A bubble from the left */}
      <path
        d="M10 18a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H21l-6 5v-5a5 5 0 0 1-5-5Z"
        fill="var(--color-accent)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <circle cx="17" cy="22" r="1.6" fill="var(--color-background)" />
      <circle cx="23" cy="22" r="1.6" fill="var(--color-background)" />
      <circle cx="29" cy="22" r="1.6" fill="var(--color-background)" />
      {/* A bubble back from the right */}
      <path
        d="M62 36a5 5 0 0 0-5-5H44a5 5 0 0 0-5 5v7a5 5 0 0 0 5 5h8l6 5v-5a5 5 0 0 0 4-5Z"
        fill="var(--color-primary)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <path d="M45 37h12M45 42h8" stroke="var(--color-background)" strokeWidth="2" />
    </svg>
  );
}

/** Step 3: a rolled plan with a check mark */
export function ScrollIllustration({ className }: IllustrationProps) {
  return (
    <svg {...base} className={className}>
      {/* The sheet */}
      <path
        d="M19 17h34v37H19Z"
        fill="var(--color-background)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <path d="M26 27h20M26 34h20M26 41h11" stroke="var(--color-accent)" strokeWidth="2.2" />
      {/* The rolled ends */}
      <rect
        x="14"
        y="11"
        width="44"
        height="8"
        rx="4"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <rect
        x="14"
        y="52"
        width="44"
        height="8"
        rx="4"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      {/* The check mark */}
      <circle
        cx="50"
        cy="45"
        r="11"
        fill="var(--color-success)"
        stroke="var(--color-background)"
        strokeWidth="2"
      />
      <path d="m44.5 45.5 4 4 7-8" stroke="var(--color-background)" strokeWidth="3" />
    </svg>
  );
}

/** The illustration for step `index` (0 is the letter, 1 the phone, 2 the plan) */
export function StepIllustration({ index, className }: IllustrationProps & { index: number }) {
  if (index % 3 === 0) return <LetterIllustration className={className} />;
  if (index % 3 === 1) return <PhoneIllustration className={className} />;
  return <ScrollIllustration className={className} />;
}
