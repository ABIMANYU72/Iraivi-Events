/** A banana leaf drawn in line and wash: midrib, side veins and a curled tip. Decorative only. */
export function LeafIllustration({ size = 220, className }: { size?: number; className?: string }) {
  const veins = Array.from({ length: 11 }, (_, i) => 30 + i * 14);
  return (
    <svg
      className={className}
      width={size}
      height={size * 0.62}
      viewBox="0 0 220 136"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 68C40 14 150 6 212 62C150 128 44 128 8 68Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M8 68L212 62" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {veins.map((x) => (
        <g key={x} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity="0.75">
          <path d={`M${x} ${68 - (x - 8) * 0.03}L${x + 16} ${24 + Math.abs(x - 110) * 0.18}`} />
          <path d={`M${x} ${68 - (x - 8) * 0.03}L${x + 16} ${108 - Math.abs(x - 110) * 0.18}`} />
        </g>
      ))}
    </svg>
  );
}
