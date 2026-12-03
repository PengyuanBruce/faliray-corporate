import { asset } from '../../lib/asset';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUpRight, X } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';

/**
 * Interactive campus hero: an aerial factory render with pulsing production-zone
 * markers and an anchored zone card. On narrow screens the render is cropped and the
 * zones become an expandable index list so every zone stays reachable by tap.
 */
export default function HeroCampus() {
  const { t } = useLang();
  const [activeCode, setActiveCode] = useState(null);
  const [openIndex, setOpenIndex] = useState(null);
  const markerRefs = useRef({});
  const zones = t.zones;

  useEffect(() => {
    if (!activeCode) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setActiveCode(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeCode]);

  const moveFocus = (event, index) => {
    const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const forward = event.key === 'ArrowRight' || event.key === 'ArrowDown';
    const nextIndex = (index + (forward ? 1 : -1) + zones.length) % zones.length;
    const next = markerRefs.current[zones[nextIndex].code];
    if (next) next.focus();
  };

  return (
    <section className="hero" data-component="hero-campus" aria-labelledby="hero-title">
      <div className="hero__stage">
        <img
          className="hero__media"
          src={asset('assets/images/campus-hero.webp')}
          alt="Aerial view of the container building campus: steel workshop, panel hall, gantry cranes and rows of finished modules along a central road"
          width="2048"
          height="1152"
          fetchpriority="high"
          decoding="async"
        />
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__vignette" aria-hidden="true" />

        <div className="hero__traffic" aria-hidden="true">
          <span className="hero__traffic-dot" />
          <span className="hero__traffic-dot hero__traffic-dot--late" />
        </div>

        <div className="hero__markers">
          {zones.map((zone, index) => (
            <div
              key={zone.code}
              className="zone-anchor"
              style={{ left: zone.x, top: zone.y }}
              onMouseEnter={() => setActiveCode(zone.code)}
              onMouseLeave={() => setActiveCode(null)}
            >
              <button
                type="button"
                ref={(node) => {
                  markerRefs.current[zone.code] = node;
                }}
                className={`zone-marker${activeCode === zone.code ? ' is-active' : ''}`}
                style={{ '--zone-delay': `${index * 180}ms` }}
                aria-expanded={activeCode === zone.code}
                aria-label={`${t.hero.markerAria} ${zone.code}: ${zone.name}`}
                onFocus={() => setActiveCode(zone.code)}
                onClick={() => setActiveCode((current) => (current === zone.code ? null : zone.code))}
                onKeyDown={(event) => moveFocus(event, index)}
              >
                <span className="zone-marker__pulse" aria-hidden="true" />
                <span className="zone-marker__core" aria-hidden="true" />
                <span className="zone-marker__code">{zone.code}</span>
              </button>

              {activeCode === zone.code ? (
                <div className="zone-card" role="group" aria-label={zone.name}>
                  <div className="zone-card__head">
                    <span className="zone-card__code">
                      {t.hero.zoneLabel} {zone.code}
                    </span>
                    <button
                      type="button"
                      className="zone-card__close"
                      aria-label={t.hero.zoneClose}
                      onClick={() => setActiveCode(null)}
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  </div>
                  <h3 className="zone-card__title">{zone.name}</h3>
                  <p className="zone-card__body">{zone.summary}</p>
                  <Link className="zone-card__link" to="/products">
                    {t.hero.zoneLink}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              ) : null}
            </div>
          ))}
        </div>

        <div className="hero__content">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-rule" aria-hidden="true" />
            {t.hero.eyebrow}
          </p>
          <h1 className="hero__title" id="hero-title">
            {t.hero.title}
          </h1>
          <p className="hero__lede">{t.hero.lede}</p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/#quote">
              {t.hero.primary}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link className="button button--secondary button--on-dark" to="/products">
              {t.hero.secondary}
            </Link>
          </div>
        </div>

        <div className="hero__footer">
          <div className="hero__legend" aria-hidden="true">
            <span className="hero__legend-hint">{t.hero.hint}</span>
            <ul className="hero__legend-list">
              {zones.map((zone) => (
                <li key={zone.code}>
                  <span className="hero__legend-dot" />
                  {zone.name}
                </li>
              ))}
            </ul>
          </div>
          <span className="hero__scroll">
            <ArrowDown size={14} aria-hidden="true" />
            {t.stats.eyebrow}
          </span>
        </div>
      </div>

      <div className="zone-index" data-component="zone-index">
        <p className="zone-index__label">{t.hero.zoneIndex}</p>
        <ul className="zone-index__list">
          {zones.map((zone) => {
            const open = openIndex === zone.code;
            return (
              <li key={zone.code} className="zone-index__item">
                <button
                  type="button"
                  className="zone-index__trigger"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : zone.code)}
                >
                  <span className="zone-index__code">{zone.code}</span>
                  <span className="zone-index__name">{zone.name}</span>
                  <span className="zone-index__sign" aria-hidden="true">
                    {open ? '−' : '+'}
                  </span>
                </button>
                {open ? <p className="zone-index__body">{zone.summary}</p> : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
