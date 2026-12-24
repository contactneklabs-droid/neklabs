import { Link } from 'react-router-dom';
import { routes } from '../config/routes';
import { getWhatsAppUrl, navigation, site } from '../config/site';
import { projects } from '../data/projects';
import { ArrowRight } from './Icons';

interface FooterProps {
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="site-footer">
      <div className="container">
        <Link to={routes.contact} className="footer-cta">
          <span className="footer-cta__text">Get started today</span>
          <ArrowRight size={22} className="footer-cta__arrow" />
        </Link>

        <div className="footer-card">
          <div className="footer-card__brand">
            <Link to="/" className="footer-brand" aria-label="NEk.LABS — Home">
              <span className="footer-brand__mark" aria-hidden="true" />
              <span className="footer-brand__wordmark">NEk.LABS</span>
            </Link>
          </div>

          <div className="footer-columns">
            <div className="footer-col">
              <h3 className="footer-col__title">Navigation</h3>
              <ul className="footer-col__list">
                {navigation.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-col__title">Other projects</h3>
              <ul className="footer-col__list">
                {projects.slice(0, 4).map((project) => (
                  <li key={project.slug}>
                    <Link to={routes.work(project.slug)}>{project.name}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-col__title">Resources</h3>
              <ul className="footer-col__list">
                <li>
                  <button type="button" onClick={() => onOpenLegal('privacy')}>
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => onOpenLegal('terms')}>
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <a href={`mailto:${site.email}`}>Email</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h3 className="footer-col__title">Socials</h3>
              <ul className="footer-col__list">
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </li>
                <li>
                  {whatsappUrl ? (
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  ) : (
                    <Link to="/contact">WhatsApp</Link>
                  )}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-bottom__copy">
            © {site.year} NEk.LABS. All rights reserved.
          </p>
          <p className="footer-bottom__note">
            Independent digital technology studio — engineering digital experiences, intelligent
            systems, and meaningful solutions.
          </p>
        </div>
      </div>
    </footer>
  );
}
