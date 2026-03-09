import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function ClipCard({ headline, outlet, description, url, index = 0 }) {
  const ref = useScrollAnimation();

  return (
    <article
      className="clip-card animate-fade-up"
      ref={ref}
      style={{ '--delay': `${index * 0.1}s` }}
    >
      <span className="clip-card__outlet">{outlet}</span>
      <h3 className="clip-card__headline">{headline}</h3>
      <p className="clip-card__description">{description}</p>
      <a
        className="clip-card__link"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
      >
        Read article →
      </a>
    </article>
  );
}
