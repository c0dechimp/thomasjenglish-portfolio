import { siteConfig } from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <span className="footer__copyright">© 2026 {siteConfig.name}</span>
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
        </div>
      </div>
    </footer>
  );
}
