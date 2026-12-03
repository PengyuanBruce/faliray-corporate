import { asset } from '../../lib/asset';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';
import SectionHeading from '../common/SectionHeading';

export default function Capability() {
  const { t } = useLang();

  return (
    <section className="section capability" id="capability" data-component="capability-section">
      <div className="shell capability__grid">
        <div className="capability__intro">
          <SectionHeading eyebrow={t.capability.eyebrow} title={t.capability.title} lede={t.capability.lede} />
          <Link className="text-link" to="/about">
            {t.capability.link}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="capability__detail">
          <h3 className="spec-title">{t.capability.specTitle}</h3>
          <dl className="spec-table">
            {t.capability.rows.map(([key, value]) => (
              <div className="spec-table__row" key={key}>
                <dt>{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <figure className="capability__figure">
            <img
              src={asset('assets/images/factory-steel-line.webp')}
              alt="Steel frame production line inside the factory hall with welded floor frames on jigs"
              width="2048"
              height="1376"
              loading="lazy"
              decoding="async"
            />
            <figcaption>{t.capability.caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
