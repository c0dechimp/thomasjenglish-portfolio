import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { PDFViewer } from './PDFViewer';

export function ArticleCard({
  headline,
  outlet,
  description,
  externalUrl,
  pdfUrl,
  index = 0,
}) {
  const ref = useScrollAnimation();

  return (
    <article
      className="article-card animate-fade-up"
      ref={ref}
      style={{ '--delay': `${index * 0.12}s` }}
    >
      <span className="article-card__outlet">{outlet}</span>
      <h3 className="article-card__headline">{headline}</h3>
      <p className="article-card__description">{description}</p>
      <div className="article-card__actions">
        {pdfUrl ? (
          <PDFViewer src={pdfUrl} title={headline} mode="inline" />
        ) : null}
        <a
          className="article-card__btn article-card__btn--secondary"
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Read at {outlet} →
        </a>
      </div>
    </article>
  );
}
