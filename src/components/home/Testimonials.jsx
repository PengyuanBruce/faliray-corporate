import { useLang } from '../../context/LanguageContext';
import SectionHeading from '../common/SectionHeading';

export default function Testimonials() {
  const { t } = useLang();

  return (
    <section className="section testimonials" data-component="testimonials-section">
      <div className="testimonials__dots" aria-hidden="true" />
      <div className="shell">
        <SectionHeading eyebrow={t.testimonials.eyebrow} title={t.testimonials.title} />
        <div className="testimonials__grid">
          {t.testimonials.items.map((item) => (
            <figure className="testimonial" key={item.quote}>
              <span className="testimonial__rule" aria-hidden="true" />
              <blockquote>{item.quote}</blockquote>
              <figcaption>
                <span className="testimonial__role">{item.role}</span>
                <span className="testimonial__place">{item.place}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="testimonials__note">{t.testimonials.note}</p>
      </div>
    </section>
  );
}
