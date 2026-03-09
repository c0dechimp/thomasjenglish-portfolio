import { SectionHeader } from '../components/SectionHeader';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { stats, screenshots } from '../data/impact';

function ImpactItem({ label, sublabel, index }) {
  const ref = useScrollAnimation();
  return (
    <div
      className="impact-item animate-fade-up"
      ref={ref}
      style={{ '--delay': `${index * 0.12}s` }}
    >
      <div className="impact-item__institution">{label}</div>
      <p className="impact-item__description">{sublabel}</p>
    </div>
  );
}

function ScreenshotCard({ src, alt, caption }) {
  const ref = useScrollAnimation();
  return (
    <figure className="impact-screenshot animate-fade-up" ref={ref}>
      <img src={src} alt={alt} loading="lazy" />
      {caption && (
        <figcaption className="impact-screenshot__caption">{caption}</figcaption>
      )}
    </figure>
  );
}

export function Impact() {
  return (
    <section className="section" id="impact">
      <div className="container">
        <SectionHeader title="Impact" number="04" />
        {stats.map((stat, i) => (
          <ImpactItem
            key={stat.id}
            label={stat.label}
            sublabel={stat.sublabel}
            index={i}
          />
        ))}
        {screenshots.length > 0 && (
          <div className="grid grid--2">
            {screenshots.map((shot) => (
              <ScreenshotCard key={shot.id} {...shot} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
