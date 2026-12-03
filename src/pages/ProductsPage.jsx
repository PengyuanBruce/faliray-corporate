import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { useLang } from '../context/LanguageContext';
import ProductTile from '../components/products/ProductTile';

const PAGE_SIZE = 24;

export default function ProductsPage() {
  const { t } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();
  const [catalog, setCatalog] = useState(null);
  const [query, setQuery] = useState('');
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    let cancelled = false;
    import('../data/catalog.json')
      .then((module) => {
        if (!cancelled) setCatalog(module.default);
      })
      .catch(() => {
        if (!cancelled) setCatalog({ groups: [], items: [] });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const items = catalog?.items || [];
  const total = items.length;

  const groups = useMemo(() => {
    if (!catalog) return [];
    return catalog.groups.filter((entry) => entry.count > 0);
  }, [catalog]);

  const requested = searchParams.get('group') || 'all';
  const group = useMemo(() => {
    if (requested === 'all') return 'all';
    if (!catalog) return requested;
    return groups.some((entry) => entry.slug === requested) ? requested : 'all';
  }, [requested, catalog, groups]);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [group, query]);

  const setGroup = (slug) => {
    setVisible(PAGE_SIZE);
    if (slug === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ group: slug }, { replace: true });
    }
  };

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const groupMatch = group === 'all' || item.g === group;
      const textMatch = !needle || item.t.toLowerCase().includes(needle);
      return groupMatch && textMatch;
    });
  }, [items, group, query]);

  const shown = filtered.slice(0, visible);
  const labels = {
    priceLabel: t.productsPage.priceLabel,
    moqLabel: t.productsPage.moqLabel,
    view: t.productsPage.view
  };

  return (
    <>
      <section className="page-head" data-component="products-page-head">
        <div className="shell">
          <p className="breadcrumb">
            <Link to="/">{t.nav.products}</Link>
            <span aria-hidden="true">/</span>
            <span>{t.productsPage.eyebrow}</span>
          </p>
          <h1 className="page-head__title">{t.productsPage.title}</h1>
          <p className="page-head__lede">{t.productsPage.lede}</p>
          <p className="page-head__note">{t.productsPage.sourceNote}</p>
        </div>
      </section>

      <section className="section section--tight" data-component="products-catalog">
        <div className="shell">
          <div className="catalog-tools">
            <div className="filter-row" role="group" aria-label={t.productsPage.eyebrow}>
              <button
                type="button"
                className={`chip${group === 'all' ? ' is-active' : ''}`}
                aria-pressed={group === 'all'}
                onClick={() => setGroup('all')}
              >
                {t.productsPage.all}
                <span className="chip__count">{total}</span>
              </button>
              {groups.map((entry) => (
                <button
                  key={entry.slug}
                  type="button"
                  className={`chip${group === entry.slug ? ' is-active' : ''}`}
                  aria-pressed={group === entry.slug}
                  onClick={() => setGroup(entry.slug)}
                >
                  {t.productsPage.groups[entry.slug] || entry.slug}
                  <span className="chip__count">{entry.count}</span>
                </button>
              ))}
            </div>

            <label className="catalog-search">
              <span className="catalog-search__label">{t.productsPage.searchLabel}</span>
              <span className="catalog-search__field">
                <Search size={16} aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t.productsPage.searchPlaceholder}
                />
              </span>
            </label>
          </div>

          <p className="catalog-status" aria-live="polite">
            {t.productsPage.showing
              .replace('{shown}', String(Math.min(visible, filtered.length)))
              .replace('{total}', String(filtered.length))}
          </p>

          {!catalog ? (
            <div className="catalog-skeleton" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, index) => (
                <span className="catalog-skeleton__cell" key={index} />
              ))}
            </div>
          ) : null}

          {catalog && filtered.length === 0 ? (
            <div className="catalog-empty">
              <p>{t.productsPage.empty}</p>
              <button
                type="button"
                className="text-link"
                onClick={() => {
                  setQuery('');
                  setGroup('all');
                }}
              >
                {t.productsPage.reset}
              </button>
            </div>
          ) : null}

          <div className="tile-grid">
            {shown.map((item) => (
              <ProductTile
                key={item.id}
                item={item}
                groupLabel={t.productsPage.groups[item.g] || ''}
                labels={labels}
              />
            ))}
          </div>

          {filtered.length > visible ? (
            <div className="catalog-more">
              <button type="button" className="button button--secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                {t.productsPage.loadMore}
              </button>
            </div>
          ) : null}

          <aside className="custom-card" data-component="custom-engineering">
            <div>
              <p className="custom-card__meta">{t.productsPage.eyebrow}</p>
              <h2 className="custom-card__title">{t.productsPage.custom.title}</h2>
              <p className="custom-card__body">{t.productsPage.custom.body}</p>
            </div>
            <Link className="button button--primary" to="/#quote">
              {t.productsPage.custom.link}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
