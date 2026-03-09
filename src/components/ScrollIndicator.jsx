export function ScrollIndicator() {
  return (
    <div className="scroll-indicator animate-bounce">
      <span className="scroll-indicator__text">Scroll</span>
      <svg
        className="scroll-indicator__chevron"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
