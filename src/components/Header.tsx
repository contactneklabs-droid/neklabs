import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { getWhatsAppUrl, navigation, site } from '../config/site';
import { ScrollProgress } from './ScrollProgress';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    document.body.classList.add('mobile-nav-open');
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('mobile-nav-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label={`${site.brand} — Home`}>
            <img
              className="brand__icon"
              src={site.logoLocal}
              alt=""
              width={36}
              height={36}
            />
            <span className="brand__wordmark">{site.brand}</span>
          </Link>

          <nav className="primary-nav" aria-label="Primary navigation">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className="primary-nav__link"
              >
                <span className="primary-nav__index" aria-hidden="true">
                  {item.index}
                </span>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <ScrollProgress />

          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="nav-toggle__bar" />
            <span className="nav-toggle__bar" />
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className="mobile-nav"
        data-open={menuOpen}
        aria-hidden={!menuOpen}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setMenuOpen(false);
            toggleRef.current?.focus();
          }
        }}
      >
        <nav aria-label="Mobile navigation">
          <ul className="mobile-nav__list">
            {navigation.map((item) => (
              <li className="mobile-nav__item" key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className="mobile-nav__link"
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={() => setMenuOpen(false)}
                >
                  <span className="mobile-nav__index" aria-hidden="true">
                    {item.index}
                  </span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-nav__foot">
          <span className="mono">Direct inquiry</span>
          <div className="mobile-nav__actions">
            <a
              className="btn btn--ghost"
              href={getWhatsAppUrl() ?? '/contact'}
              target={getWhatsAppUrl() ? '_blank' : undefined}
              rel={getWhatsAppUrl() ? 'noopener noreferrer' : undefined}
              tabIndex={menuOpen ? 0 : -1}
            >
              WhatsApp
            </a>
            <a
              className="btn btn--ghost"
              href={`mailto:${site.email}`}
              tabIndex={menuOpen ? 0 : -1}
            >
              Email
            </a>
          </div>
          <a
            href={`mailto:${site.email}`}
            className="text-link"
            tabIndex={menuOpen ? 0 : -1}
            style={{ alignSelf: 'flex-start' }}
          >
            {site.email}
          </a>
        </div>
      </div>
    </>
  );
}
