import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function SectionHeader({ title, subtitle, id, number }) {
  const ref = useScrollAnimation();

  return (
    <header className="section-header animate-fade-up" ref={ref} id={id}>
      {number && <span className="section-header__number">{number}</span>}
      <h2 className="section-header__title">{title}</h2>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
      <div className="section-header__rule" />
    </header>
  );
}
