import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';

export default function SiteFooter() {
  const { lang, setLang, t } = useLang();
  const { footer } = t;

  return (
    <footer className="site-footer" data-component="site-footer">
      <div className="shell site-footer__grid">
        <div className="site-footer__brand">
          <p className="site-footer__wordmark">{t.brand.name}</p>
          <p className="site-footer__blurb">{footer.blurb}</p>
          <div className="lang-switch lang-switch--footer" role="group" aria-label={t.utility.language}>
            <button
              type="button"
              className={`lang-switch__button${lang === 'en' ? ' is-active' : ''}`}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              {t.utility.languages.en}
            </button>
            <button
              type="button"
              className={`lang-switch__button${lang === 'zh' ? ' is-active' : ''}`}
              aria-pressed={lang === 'zh'}
              onClick={() => setLang('zh')}
            >
              {t.utility.languages.zh}
            </button>
          </div>
        </div>

        <nav className="site-footer__col" aria-label={footer.columns.products}>
          <p className="site-footer__heading">{footer.columns.products}</p>
          <ul>
            <li>
              <Link to="/products">{footer.links.all}</Link>
            </li>
            <li>
              <Link to="/products">{footer.links.flatpack}</Link>
            </li>
            <li>
              <Link to="/products">{footer.links.detachable}</Link>
            </li>
            <li>
              <Link to="/products">{footer.links.expandable}</Link>
            </li>
            <li>
              <Link to="/products">{footer.links.camp}</Link>
            </li>
            <li>
              <Link to="/products">{footer.links.sanitary}</Link>
            </li>
          </ul>
        </nav>

        <nav className="site-footer__col" aria-label={footer.columns.company}>
          <p className="site-footer__heading">{footer.columns.company}</p>
          <ul>
            <li>
              <Link to="/about">{footer.links.about}</Link>
            </li>
            <li>
              <Link to="/about">{footer.links.capability}</Link>
            </li>
            <li>
              <Link to="/#insights">{footer.links.insights}</Link>
            </li>
            <li>
              <Link to="/#quote">{footer.links.quote}</Link>
            </li>
          </ul>
        </nav>

        <div className="site-footer__col site-footer__col--contact">
          <p className="site-footer__heading">{footer.columns.contact}</p>
          <p className="site-footer__contact-label">{footer.contact.channel}</p>
          <a className="site-footer__contact-link" href={t.brand.contactUrl} target="_blank" rel="noreferrer">
            {footer.contact.channelValue}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <p className="site-footer__meta">{footer.contact.hours}</p>
          <p className="site-footer__meta">{footer.contact.base}</p>
        </div>
      </div>

      <div className="shell site-footer__legal">
        <p>{footer.legal}</p>
        <p>{footer.legalNote}</p>
      </div>
    </footer>
  );
}
