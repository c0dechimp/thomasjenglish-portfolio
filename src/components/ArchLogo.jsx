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
      {/* Outer arch — filled walls with visual weight */}
      <path
        d="M 130 410 L 130 195 A 126 126 0 0 1 382 195 L 382 410 L 350 410 L 350 195 A 94 94 0 0 0 162 195 L 162 410 Z"
        fill="currentColor"
      />
      {/* Inner arch — doorway creating double-arch effect */}
      <path
        d="M 195 410 L 195 230 A 61 61 0 0 1 317 230 L 317 410 L 295 410 L 295 230 A 39 39 0 0 0 217 230 L 217 410 Z"
        fill="currentColor"
      />
      {/* Crossbar — horizontal lintel across the arch */}
      <rect x="130" y="280" width="252" height="10" fill="currentColor" />
      {/* Stepped base — three solid filled platforms */}
      <rect x="115" y="410" width="282" height="14" fill="currentColor" />
      <rect x="95" y="434" width="322" height="14" fill="currentColor" />
      <rect x="75" y="458" width="362" height="14" fill="currentColor" />
    </svg>
  );
}
