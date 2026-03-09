import { SectionHeader } from '../components/SectionHeader';
import { ClipCard } from '../components/ClipCard';
import { works } from '../data/works';

export function SelectedWork() {
  return (
    <section className="section" id="work">
      <div className="container">
        <SectionHeader title="Selected Work" number="01" />
        <div className="grid grid--2">
          {works.map((work, i) => (
            <ClipCard
              key={work.id}
              headline={work.headline}
              outlet={work.outlet}
              description={work.description}
              url={work.url}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
