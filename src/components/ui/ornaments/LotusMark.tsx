type LotusMarkProps = { size?: number; title?: string; className?: string };

/** Small original lotus: five petals and a base arc. Coloured via currentColor. */
export function LotusMark({ size = 32, title, className }: LotusMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M24 8c5 5 5 17 0 24-5-7-5-19 0-24Z" />
      <path d="M24 32c-2-9-9-14-17-14 0 9 7 16 17 14Z" />
      <path d="M24 32c2-9 9-14 17-14 0 9-7 16-17 14Z" />
      <path d="M6 36c6 6 12 8 18 8s12-2 18-8" />
    </svg>
  );
}
