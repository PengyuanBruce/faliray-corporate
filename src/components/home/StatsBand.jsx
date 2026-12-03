import { useEffect, useRef, useState } from 'react';
import { useLang } from '../../context/LanguageContext';

const DURATION = 900;

function formatNumber(value) {
  return value.toLocaleString('en-US');
}

/**
 * Full-bleed blue stats band. Figures count up once when first visible and stay
 * final under prefers-reduced-motion.
 */
export default function StatsBand() {
  const { t } = useLang();
  const [progress, setProgress] = useState(0);
  const bandRef = useRef(null);

  useEffect(() => {
    const node = bandRef.current;
    if (!node) return undefined;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setProgress(1);
      return undefined;
    }

    let frame = 0;
    let startedAt = 0;
    let cancelled = false;

    const step = (now) => {
      if (cancelled) return;
      if (!startedAt) startedAt = now;
      const ratio = Math.min((now - startedAt) / DURATION, 1);
      setProgress(1 - Math.pow(1 - ratio, 3));
      if (ratio < 1) frame = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            frame = window.requestAnimationFrame(step);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="stats" ref={bandRef} data-component="stats-band" aria-label={t.stats.eyebrow}>
      <div className="shell">
        <p className="stats__eyebrow">{t.stats.eyebrow}</p>
        <dl className="stats__grid">
          {t.stats.items.map((item) => {
            const target = Number(item.value);
            const current = Math.round(target * progress);
            return (
              <div className="stats__item" key={item.label}>
                <dt className="stats__label">{item.label}</dt>
                <dd className="stats__figure">
                  {formatNumber(current)}
                  <span className="stats__suffix">{item.suffix}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
