import { SectionHeader } from '../components/SectionHeader';
import { StatCallout } from '../components/StatCallout';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { stats, screenshots } from '../data/impact';

export function Impact() {
  return (
    <section className="section" id="impact">
      <div className="container">
        <SectionHeader title="Impact" />
        <div className="grid grid--2">
          {stats.map((stat, i) => (
            <StatCallout
              key={stat.id}
              label={stat.label}
              sublabel={stat.sublabel}
              index={i}
            />
          ))}
        </div>
        {screenshots.length > 0 && (
          <div style={{ marginTop: 'var(--grid-gap)' }}>
            <div className="grid grid--2">
              {screenshots.map((shot) => (
                <ScreenshotCard key={shot.id} {...shot} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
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
