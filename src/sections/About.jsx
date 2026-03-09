import { SectionHeader } from '../components/SectionHeader';
import { PDFViewer } from '../components/PDFViewer';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { siteConfig } from '../data/siteConfig';

export function About() {
  const textRef = useScrollAnimation();
  const outletsRef = useScrollAnimation();

  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeader title="About" number="05" />
        <div className="about__content">
          <div className="about__text animate-fade-up" ref={textRef}>
            {/* PLACEHOLDER: Replace these paragraphs with your real bio */}
            <p>
              Thomas English is a journalist and editor based in Washington, DC,
              covering policy, government accountability, and institutional power.
              His reporting has broken national stories on federal spending,
              executive authority, and bureaucratic resistance.
            </p>
            <p>
              Previously, he has written for the Daily Caller News Foundation and
              State of the Day. His investigative work has been cited in White
              House press briefings and covered by national broadcast outlets.
            </p>
            {/* END PLACEHOLDER */}
            <div className="about__actions">
              <PDFViewer
                src={siteConfig.resumePdf}
                title="Resume"
                mode="modal"
              />
            </div>
          </div>
          <div className="animate-fade-up" ref={outletsRef} style={{ '--delay': '0.15s' }}>
            <div className="about__outlets">
              {siteConfig.outlets.map((outlet) => (
                <span key={outlet} className="about__outlet">
                  {outlet}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
