type SprigMarkProps = { size?: number; className?: string };

/** Small original leaf sprig: a curved stem with paired leaves. Coloured via currentColor. */
export function SprigMark({ size = 32, className }: SprigMarkProps) {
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
      aria-hidden="true"
      focusable="false"
    >
      <path d="M24 44C24 32 24 20 24 6" />
      <path d="M24 16c-6 0-10-3-11-8 6 0 10 3 11 8Z" />
      <path d="M24 16c6 0 10-3 11-8-6 0-10 3-11 8Z" />
      <path d="M24 28c-6 0-10-3-11-8 6 0 10 3 11 8Z" />
      <path d="M24 28c6 0 10-3 11-8-6 0-10 3-11 8Z" />
      <path d="M24 40c-5 0-8-2-9-6 5 0 8 2 9 6Z" />
      <path d="M24 40c5 0 8-2 9-6-5 0-8 2-9 6Z" />
    </svg>
  );
}
