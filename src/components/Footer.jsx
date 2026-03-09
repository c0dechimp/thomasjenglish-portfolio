import { siteConfig } from '../data/siteConfig';
import { ArchLogo } from './ArchLogo';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__logo">
            <ArchLogo size={24} />
          </div>
          <ul className="footer__links">
            <li>
              <a href={`mailto:${siteConfig.email}`}>Email</a>
            </li>
            <li>
              {/* PLACEHOLDER: Replace with real Twitter/X URL */}
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
              >
                Twitter / X
              </a>
            </li>
            <li>
              {/* PLACEHOLDER: Replace with real Substack URL */}
              <a
                href={siteConfig.social.substack}
                target="_blank"
                rel="noopener noreferrer"
              >
                Substack
              </a>
            </li>
          </ul>
          <span className="footer__copyright">&copy; 2026 {siteConfig.name}</span>
        </div>
      </div>
    </footer>
  );
}
