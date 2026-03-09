import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ArchLogo } from './ArchLogo';
import { ScrollIndicator } from './ScrollIndicator';

export function Hero() {
  const preRef = useScrollAnimation({ threshold: 0.1 });
  const nameRef = useScrollAnimation({ threshold: 0.1 });
  const subRef = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="hero section">
      <div className="hero__watermark">
        <ArchLogo size={500} opacity={1} />
      </div>
      <div className="container hero__content">
        <span
          className="hero__pre-name animate-fade-up"
          ref={preRef}
        >
          Thomas
        </span>
        <h1
          className="hero__name animate-fade-up"
          ref={nameRef}
          style={{ '--delay': '0.1s' }}
        >
          ENGLISH
        </h1>
        <p
          className="hero__subtitle animate-fade-up"
          ref={subRef}
          style={{ '--delay': '0.25s' }}
        >
          Writer
        </p>
      </div>
      <div className="hero__scroll">
        <ScrollIndicator />
      </div>
    </section>
  );
}
