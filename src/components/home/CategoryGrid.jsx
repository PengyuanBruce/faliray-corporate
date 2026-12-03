import { asset } from '../../lib/asset';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';
import SectionHeading from '../common/SectionHeading';
import categories from '../../data/categories.json';

function CategoryCard({ entry, index, name, labels }) {
  const [failed, setFailed] = useState(false);
  const thumb = failed ? asset('assets/images/placeholder.svg') : `${entry.image}_300x300.jpg`;

  return (
    <Link className="category-card" to={`/products?group=${entry.slug}`} data-component="category-card">
      <span className="category-card__media">
        <img
          src={thumb}
          alt={name}
          width="300"
          height="300"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
        <span className="category-card__index">{String(index + 1).padStart(2, '0')}</span>
      </span>
      <span className="category-card__body">
        <span className="category-card__name">{name}</span>
        <span className="category-card__meta">
          {labels.listings.replace('{count}', String(entry.count))}
        </span>
        <span className="category-card__cta">
          {labels.cardLink}
          <ArrowRight size={14} aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}

export default function CategoryGrid() {
  const { t } = useLang();
  const groups = categories.categories;

  return (
    <section className="section section--mist" id="series" data-component="product-categories">
      <div className="shell">
        <div className="section-head section-head--split">
          <div>
            <SectionHeading eyebrow={t.products.eyebrow} title={t.products.title} lede={t.products.lede} />
            <p className="category-summary">
              {t.products.summary
                .replace('{groups}', String(groups.length))
                .replace('{total}', categories.total.toLocaleString('en-US'))}
            </p>
          </div>
          <Link className="text-link section-head__link" to="/products">
            {t.products.viewAll}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="category-grid">
          {groups.map((entry, index) => (
            <CategoryCard
              key={entry.slug}
              entry={entry}
              index={index}
              name={t.productsPage.groups[entry.slug] || entry.slug}
              labels={{ listings: t.products.listings, cardLink: t.products.cardLink }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
