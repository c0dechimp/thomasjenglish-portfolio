export function ArchLogo({ size = 40, className = '', opacity = 1 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={{ opacity }}
      aria-hidden="true"
    >
      {/* Outer arch — inverted U with straight vertical sides */}
      <path
        d="M 140 400 V 180 A 116 116 0 0 1 372 180 V 400"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="square"
      />
      {/* Inner arch — concentric, smaller radius */}
      <path
        d="M 185 400 V 200 A 71 71 0 0 1 327 200 V 400"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="square"
      />
      {/* Crossbar — horizontal lintel at midpoint, echoes the letter "T" */}
      <line
        x1="140"
        y1="290"
        x2="372"
        y2="290"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="square"
      />
      {/* Stepped base — three horizontal platforms */}
      <line
        x1="120"
        y1="400"
        x2="392"
        y2="400"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="square"
      />
      <line
        x1="100"
        y1="430"
        x2="412"
        y2="430"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="square"
      />
      <line
        x1="80"
        y1="460"
        x2="432"
        y2="460"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="square"
      />
    </svg>
  );
}
