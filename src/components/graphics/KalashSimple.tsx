import styles from "./graphics.module.css";

type KalashSimpleProps = { size?: number; className?: string };

/** A kalash drawn simply: a pot with a coconut and five mango leaves. Still, never animated. */
export function KalashSimple({ size = 72, className }: KalashSimpleProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size * 1.1}
      viewBox="0 0 80 88"
      aria-hidden="true"
      focusable="false"
    >
      <g className={styles.success}>
        <path d="M40 34C30 24 22 18 12 18c4 10 14 16 28 16Z" fill="currentColor" opacity="0.9" />
        <path d="M40 34C50 24 58 18 68 18c-4 10-14 16-28 16Z" fill="currentColor" opacity="0.9" />
        <path d="M40 34C34 22 32 12 34 2c8 8 10 18 6 32Z" fill="currentColor" />
        <path d="M40 34C46 22 48 12 46 2c-8 8-10 18-6 32Z" fill="currentColor" />
        <path d="M40 34c-3-9-2-18 0-26 2 8 3 17 0 26Z" fill="currentColor" opacity="0.7" />
      </g>
      <g className={styles.accent}>
        <ellipse cx="40" cy="32" rx="12" ry="9" fill="currentColor" />
        <path
          d="M32 29c4 3 12 3 16 0M33 34c4 2 10 2 14 0"
          stroke="var(--color-primary-dark)"
          strokeWidth="1"
          fill="none"
        />
      </g>
      <g className={styles.primary}>
        <path d="M26 44h28c0 4-2 6-4 6H30c-2 0-4-2-4-6Z" fill="currentColor" />
        <path
          d="M30 50c-12 4-18 12-18 22 0 10 12 14 28 14s28-4 28-14c0-10-6-18-18-22Z"
          fill="currentColor"
        />
      </g>
      <g className={styles.accent}>
        <path
          d="M18 66c14 6 30 6 44 0"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M22 76c12 4 24 4 36 0"
          stroke="currentColor"
          strokeWidth="1.4"
          fill="none"
          strokeLinecap="round"
          opacity="0.7"
        />
        <circle cx="40" cy="58" r="3" fill="currentColor" />
      </g>
    </svg>
  );
}
