/** A clock showing 7:30 with an arrow running anticlockwise around it. Decorative only. */
export function ClockIllustration({
  size = 260,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="100"
        cy="100"
        r="74"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="3"
      />
      {ticks.map((angle) => (
        <line
          key={angle}
          x1="100"
          y1="34"
          x2="100"
          y2={angle % 90 === 0 ? 46 : 40}
          stroke="currentColor"
          strokeWidth={angle % 90 === 0 ? 3 : 2}
          strokeLinecap="round"
          transform={`rotate(${angle} 100 100)`}
        />
      ))}
      {/* 7:30: hour hand between 7 and 8, minute hand on 6 */}
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="68"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        transform="rotate(225 100 100)"
      />
      <line
        x1="100"
        y1="100"
        x2="100"
        y2="48"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        transform="rotate(180 100 100)"
      />
      <circle cx="100" cy="100" r="5" fill="currentColor" />
      {/* the clock runs backwards: a dotted anticlockwise arc with an arrow head */}
      <path
        d="M100 14A86 86 0 1 0 186 100"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 8"
      />
      <path
        d="M96 4L108 14L96 24"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
