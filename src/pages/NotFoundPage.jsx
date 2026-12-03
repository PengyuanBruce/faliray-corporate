import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLang();

  return (
    <section className="not-found" data-component="not-found">
      <div className="shell not-found__inner">
        <p className="not-found__code">{t.notFound.code}</p>
        <h1 className="not-found__title">{t.notFound.title}</h1>
        <p className="not-found__body">{t.notFound.body}</p>
        <div className="not-found__actions">
          <Link className="button button--primary" to="/">
            {t.notFound.home}
          </Link>
          <Link className="button button--secondary" to="/products">
            {t.notFound.products}
          </Link>
        </div>
      </div>
    </section>
  );
}
