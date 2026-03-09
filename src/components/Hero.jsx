import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArchLogo } from './ArchLogo';
import { ScrollIndicator } from './ScrollIndicator';
import { siteConfig } from '../data/siteConfig';

export function Hero() {
  const nameRef = useScrollAnimation({ threshold: 0.1 });
  const taglineRef = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="hero section">
      <div className="hero__watermark">
        <ArchLogo size={500} opacity={1} />
      </div>
      <div className="container hero__content">
        <h1 className="hero__name animate-fade-up" ref={nameRef}>
          {siteConfig.name}
        </h1>
        <p
          className="hero__tagline animate-fade-up"
          ref={taglineRef}
          style={{ '--delay': '0.15s' }}
        >
          {siteConfig.tagline}
        </p>
      </div>
      <div className="hero__scroll">
        <ScrollIndicator />
      </div>
    </section>
  );
}
