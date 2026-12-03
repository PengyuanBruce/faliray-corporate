import { asset } from '../lib/asset';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../context/LanguageContext';

const CHAPTER_IMAGES = [
  null,
  {
    src: asset('assets/images/campus-hero.webp'),
    alt: 'Aerial view of the modular building campus with workshops and the load-out yard',
    width: '2048',
    height: '1152'
  },
  {
    src: asset('assets/images/factory-steel-line.webp'),
    alt: 'Welded steel floor frames on jigs inside the production hall',
    width: '2048',
    height: '1376'
  },
  {
    src: asset('assets/images/factory-loadout-yard.webp'),
    alt: 'Finished container modules staged in the yard under a gantry crane at dusk',
    width: '2048',
    height: '1376'
  }
];

export default function AboutPage() {
  const { t } = useLang();

  return (
    <>
      <section className="page-head" data-component="about-page-head">
        <div className="shell">
          <p className="breadcrumb">
            <Link to="/">{t.nav.about}</Link>
            <span aria-hidden="true">/</span>
            <span>{t.about.eyebrow}</span>
          </p>
          <h1 className="page-head__title">{t.about.title}</h1>
          <p className="page-head__lede">{t.about.lede}</p>
        </div>
      </section>

      <section className="section section--tight" data-component="about-chapters">
        <div className="shell about-chapters">
          {t.about.chapters.map((chapter, index) => (
            <article className="chapter" key={chapter.code}>
              <div className="chapter__main">
                <p className="chapter__code">
                  <span>{chapter.code}</span>
                  <span className="chapter__rule" aria-hidden="true" />
                </p>
                <h2 className="chapter__title">{chapter.title}</h2>
                <p className="chapter__body">{chapter.body}</p>
              </div>
              <dl className="spec-table chapter__facts">
                {chapter.facts.map(([key, value]) => (
                  <div className="spec-table__row" key={key}>
                    <dt>{key}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              {CHAPTER_IMAGES[index] ? (
                <figure className="chapter__figure">
                  <img
                    src={CHAPTER_IMAGES[index].src}
                    alt={CHAPTER_IMAGES[index].alt}
                    width={CHAPTER_IMAGES[index].width}
                    height={CHAPTER_IMAGES[index].height}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="cta-band" data-component="about-cta">
        <div className="shell cta-band__inner">
          <div>
            <h2 className="cta-band__title">{t.about.ctaTitle}</h2>
            <p className="cta-band__body">{t.about.ctaBody}</p>
          </div>
          <Link className="button button--on-navy" to="/#quote">
            {t.about.ctaButton}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
