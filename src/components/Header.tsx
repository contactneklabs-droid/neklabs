import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { navigation, site } from '../config/site';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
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

          <button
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
