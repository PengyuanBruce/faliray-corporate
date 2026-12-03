import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';
import UtilityBar from './UtilityBar';

const NAV_ITEMS = [
  { to: '/products', key: 'products' },
  { to: '/#capability', key: 'capability' },
  { to: '/about', key: 'about' },
  { to: '/#insights', key: 'insights' }
];

function isActiveLink(pathname, hash, to) {
  if (to === '/products') return pathname === '/products';
  if (to === '/about') return pathname === '/about';
  if (to === '/#capability') return pathname === '/' && hash === '#capability';
  if (to === '/#insights') return pathname === '/' && hash === '#insights';
  return false;
}

export default function SiteHeader() {
  const { t } = useLang();
  const location = useLocation();
  const [condensed, setCondensed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.classList.toggle('is-locked', drawerOpen);
    return () => document.body.classList.remove('is-locked');
  }, [drawerOpen]);

  useEffect(() => {
    if (!drawerOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <>
      <UtilityBar />
      <header className={`site-header${condensed ? ' is-condensed' : ''}`} data-component="site-header">
        <div className="shell site-header__inner">
          <Link className="wordmark" to="/" aria-label={t.brand.name}>
            <span className="wordmark__mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="wordmark__text">{t.brand.name}</span>
          </Link>

          <nav className="site-nav" aria-label={t.nav.products}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`site-nav__link${
                  isActiveLink(location.pathname, location.hash, item.to) ? ' is-active' : ''
                }`}
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <Link className="button button--primary site-header__cta" to="/#quote">
              {t.nav.quote}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="icon-button site-header__burger"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              aria-label={drawerOpen ? t.nav.close : t.nav.menu}
              onClick={() => setDrawerOpen((open) => !open)}
            >
              {drawerOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {drawerOpen ? (
          <div className="drawer" id="mobile-drawer" data-component="mobile-drawer">
            <nav className="drawer__nav" aria-label={t.nav.menu}>
              {NAV_ITEMS.map((item, index) => (
                <NavLink key={item.to} to={item.to} className="drawer__link">
                  <span className="drawer__index">{String(index + 1).padStart(2, '0')}</span>
                  <span>{t.nav[item.key]}</span>
                </NavLink>
              ))}
            </nav>
            <Link className="button button--primary drawer__cta" to="/#quote">
              {t.nav.quote}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <div className="drawer__meta">
              <a href={t.brand.contactUrl} target="_blank" rel="noreferrer">
                {t.utility.contactValue}
              </a>
              <span>{t.utility.hours}</span>
            </div>
          </div>
        ) : null}
      </header>
    </>
  );
}
