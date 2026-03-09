import { SectionHeader } from '../components/SectionHeader';
import { ArticleCard } from '../components/ArticleCard';
import { essays } from '../data/essays';

export function Essays() {
  return (
    <section className="section" id="essays">
      <div className="container">
        <SectionHeader title="Essays & Analysis" number="02" />
        <div className="grid" style={{ gap: 'var(--grid-gap)' }}>
          {essays.map((essay, i) => (
            <ArticleCard
              key={essay.id}
              headline={essay.headline}
              outlet={essay.outlet}
              description={essay.description}
              externalUrl={essay.externalUrl}
              pdfUrl={essay.pdfUrl}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
