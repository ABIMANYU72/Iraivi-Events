type LotusLineProps = { className?: string; strokeWidth?: number };

/**
 * Large line-art lotus for hero backdrops. Strokes use currentColor, so set `color` (usually a
 * token at low opacity) on it or its parent. Decorative.
 */
export function LotusLine({ className, strokeWidth = 1.5 }: LotusLineProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 360"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* Centre petal and its inner line */}
      <path d="M300 40C352 98 352 214 300 286C248 214 248 98 300 40Z" />
      <path d="M300 74C326 124 326 200 300 252C274 200 274 124 300 74Z" opacity="0.6" />
      {/* Second ring */}
      <path d="M300 286C262 228 214 150 128 126C132 214 190 288 300 286Z" />
      <path d="M300 286C338 228 386 150 472 126C468 214 410 288 300 286Z" />
      <path d="M300 286C250 258 196 232 130 232" opacity="0.55" />
      <path d="M300 286C350 258 404 232 470 232" opacity="0.55" />
      {/* Outer petals */}
      <path d="M300 300C232 296 150 270 70 196C130 168 220 196 300 300Z" />
      <path d="M300 300C368 296 450 270 530 196C470 168 380 196 300 300Z" />
      <path d="M300 306C220 322 126 318 48 270C110 246 200 266 300 306Z" opacity="0.8" />
      <path d="M300 306C380 322 474 318 552 270C490 246 400 266 300 306Z" opacity="0.8" />
      {/* Water ripples */}
      <path d="M96 328C170 346 230 350 300 350s130-4 204-22" opacity="0.5" />
      <path d="M150 346C200 356 250 358 300 358s100-2 150-12" opacity="0.35" />
    </svg>
  );
}
