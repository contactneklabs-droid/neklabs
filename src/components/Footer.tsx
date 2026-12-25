import { Link } from 'react-router-dom';
import { routes } from '../config/routes';
import { getWhatsAppUrl, site } from '../config/site';
import { projects } from '../data/projects';
import {
  EmailIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from './Icons';

interface FooterProps {
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top reveal">
          <Link to={routes.home} className="footer-brand" aria-label="NEk.LABS — Home">
            <img
              className="footer-brand__logo"
              src={site.logoLocal}
              alt=""
              width={26}
              height={26}
            />
            <span className="footer-brand__wordmark">NEk.LABS</span>
          </Link>
          <p className="footer-top__tagline">Ideas into intelligence.</p>
        </div>

        <div className="footer-divider" aria-hidden="true" />

        <div className="footer-main reveal">
          <div className="footer-col">
            <h3 className="footer-col__title">Systems</h3>
            <ul className="footer-col__list">
              {projects.slice(0, 3).map((project) => (
                <li key={project.slug}>
                  <Link to={routes.work(project.slug)}>{project.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Studio</h3>
            <ul className="footer-col__list">
              <li>
                <Link to={routes.about}>About Us</Link>
              </li>
              <li>
                <Link to={routes.services}>Services</Link>
              </li>
              <li>
                <Link to={routes.standard}>The NEK Standard</Link>
              </li>
              <li>
                <Link to={routes.contact}>Contact</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col__title">Contact</h3>
            <div className="footer-contact">
              <a className="footer-contact__link" href="tel:+917411671684">
                7411671684
              </a>
              <a className="footer-contact__email" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <p className="footer-contact__meta">
                Independent Digital Technology Studio
                <br />
                Mon – Sat · 10:00 – 19:00 IST
              </p>
            </div>
          </div>

          <div className="footer-aside">
            <div className="footer-socials" aria-label="Social and contact links">
              <a
                className="footer-social-btn"
                href={`mailto:${site.email}`}
                aria-label="Email NEk.LABS"
                title="Email"
              >
                <EmailIcon size={16} />
              </a>
              <a
                className="footer-social-btn"
                href={whatsappUrl ?? routes.contact}
                aria-label="WhatsApp NEk.LABS"
                title="WhatsApp"
                target={whatsappUrl ? '_blank' : undefined}
                rel={whatsappUrl ? 'noopener noreferrer' : undefined}
              >
                <WhatsAppIcon size={16} />
              </a>
              <a
                className="footer-social-btn"
                href={site.linkedin}
                aria-label="NEk.LABS on LinkedIn"
                title="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon size={16} />
              </a>
              <a
                className="footer-social-btn"
                href={site.instagram}
                aria-label="NEk.LABS on Instagram"
                title="Instagram"
                target="_blank"
                rel="noopener noreferrer"
              >
                <InstagramIcon size={16} />
              </a>
            </div>

            <div className="footer-badge">
              <span className="footer-badge__dot" aria-hidden="true" />
              <span className="footer-badge__label">Accepting new projects</span>
            </div>
          </div>
        </div>

        <div className="footer-divider" aria-hidden="true" />

        <div className="footer-bottom">
          <p className="footer-bottom__copy">
            All rights reserved {site.year} © NEk.LABS
          </p>
          <div className="footer-bottom__legal">
            <button type="button" onClick={() => onOpenLegal('privacy')}>
              Privacy Policy
            </button>
            <button type="button" onClick={() => onOpenLegal('terms')}>
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              className="footer-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              Back to top ↑
            </button>
          </div>
        </div>

        <div className="footer-watermark" aria-hidden="true">
          NEk.LABS
        </div>
      </div>
    </footer>
  );
}
