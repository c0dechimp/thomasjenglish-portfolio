import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function StatCallout({ label, sublabel, index = 0 }) {
  const ref = useScrollAnimation();

  return (
    <div
      className="stat-callout animate-fade-up"
      ref={ref}
      style={{ '--delay': `${index * 0.12}s` }}
    >
      <div className="stat-callout__value">{label}</div>
      <p className="stat-callout__label">{sublabel}</p>
    </div>
  );
}
