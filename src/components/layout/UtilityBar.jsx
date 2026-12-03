import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';

/**
 * Navy utility strip above the navigation: sales channel, working hours, language switch.
 * It scrolls away; only the main navigation sticks.
 */
export default function UtilityBar() {
  const { lang, setLang, t } = useLang();

  return (
    <div className="utility-bar" data-component="utility-bar">
      <div className="shell utility-bar__inner">
        <a className="utility-bar__contact" href={t.brand.contactUrl} target="_blank" rel="noreferrer">
          <span className="utility-bar__label">{t.utility.contactLabel}</span>
          <span className="utility-bar__value">{t.utility.contactValue}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <p className="utility-bar__hours">{t.utility.hours}</p>
        <div className="lang-switch" role="group" aria-label={t.utility.language}>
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
    </div>
  );
}
