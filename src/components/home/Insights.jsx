import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';
import SectionHeading from '../common/SectionHeading';

export default function Insights() {
  const { t } = useLang();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section insights" id="insights" data-component="insights-section">
      <div className="shell">
        <div className="insights__head">
          <SectionHeading eyebrow={t.insights.eyebrow} title={t.insights.title} lede={t.insights.lede} />
          <span className="insights__dots" aria-hidden="true" />
        </div>

        <div className="insights__grid">
          {t.insights.items.map((item, index) => {
            const open = openIndex === index;
            return (
              <article className={`insight${open ? ' is-open' : ''}`} key={item.title}>
                <p className="insight__meta">{item.meta}</p>
                <h3 className="insight__title">{item.title}</h3>
                <p className="insight__summary">{item.summary}</p>
                <button
                  type="button"
                  className="insight__toggle"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  {open ? t.insights.readLess : t.insights.readMore}
                  <ChevronDown size={15} aria-hidden="true" />
                </button>
                {open ? (
                  <ul className="insight__points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
