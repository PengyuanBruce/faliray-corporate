import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Copy, MessageSquare } from 'lucide-react';
import { useLang } from '../../context/LanguageContext';
import SectionHeading from '../common/SectionHeading';

const EMPTY = {
  name: '',
  company: '',
  country: '',
  email: '',
  phone: '',
  product: '',
  quantity: '',
  message: ''
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function QuoteSection() {
  const { t } = useLang();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const brief = useMemo(() => {
    const lines = [
      `RFQ — ${values.product || t.quote.form.product}`,
      `${t.quote.form.name}: ${values.name}`,
      `${t.quote.form.company}: ${values.company || '—'}`,
      `${t.quote.form.country}: ${values.country}`,
      `${t.quote.form.email}: ${values.email}`,
      `${t.quote.form.phone}: ${values.phone || '—'}`,
      `${t.quote.form.quantity}: ${values.quantity || '—'}`,
      '',
      values.message
    ];
    return lines.join('\n');
  }, [values, t]);

  const update = (field) => (event) => {
    const { value } = event.target;
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = t.quote.errors.name;
    if (!values.country.trim()) next.country = t.quote.errors.country;
    if (!EMAIL_PATTERN.test(values.email.trim())) next.email = t.quote.errors.email;
    if (!values.product) next.product = t.quote.errors.product;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    setPrepared(true);
    setCopied(false);
  };

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(brief);
      setCopied(true);
    } catch (error) {
      setCopied(false);
    }
  };

  const reset = () => {
    setPrepared(false);
    setCopied(false);
  };

  return (
    <section className="section quote" id="quote" data-component="quote-section">
      <div className="quote__dots" aria-hidden="true" />
      <div className="shell quote__grid">
        <div className="quote__intro">
          <SectionHeading eyebrow={t.quote.eyebrow} title={t.quote.title} lede={t.quote.lede} />
          <p className="quote__promise">{t.quote.promise}</p>
          <ul className="quote__list">
            {t.quote.reassurances.map((item) => (
              <li key={item}>
                <Check size={16} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <a className="quote__fallback" href={t.brand.contactUrl} target="_blank" rel="noreferrer">
            <MessageSquare size={16} aria-hidden="true" />
            <span>
              <strong>{t.utility.contactLabel}</strong>
              {t.utility.contactValue}
            </span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="quote-panel" data-component="quote-form">
          <span className="corner-tick corner-tick--tl" aria-hidden="true" />
          <span className="corner-tick corner-tick--br" aria-hidden="true" />

          {prepared ? (
            <div className="quote-done">
              <span className="quote-done__icon" aria-hidden="true">
                <Check size={20} />
              </span>
              <h3 className="quote-done__title">{t.quote.prepared.title}</h3>
              <p className="quote-done__note">{t.quote.prepared.note}</p>
              <pre className="quote-done__brief">{brief}</pre>
              <div className="quote-done__actions">
                <button type="button" className="button button--secondary" onClick={onCopy}>
                  <Copy size={15} aria-hidden="true" />
                  {copied ? t.quote.prepared.copied : t.quote.prepared.copy}
                </button>
                <a
                  className="button button--primary"
                  href={t.brand.contactUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.quote.prepared.open}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
              <button type="button" className="text-link quote-done__reset" onClick={reset}>
                {t.quote.prepared.restart}
              </button>
            </div>
          ) : (
            <form className="quote-form" onSubmit={onSubmit} noValidate>
              <div className="quote-form__row">
                <label className="field">
                  <span className="field__label">
                    {t.quote.form.name}
                    <em aria-hidden="true">*</em>
                  </span>
                  <input
                    type="text"
                    value={values.name}
                    onChange={update('name')}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'err-name' : undefined}
                    className={errors.name ? 'has-error' : ''}
                  />
                  {errors.name ? (
                    <span className="field__error" id="err-name">
                      {errors.name}
                    </span>
                  ) : null}
                </label>

                <label className="field">
                  <span className="field__label">{t.quote.form.company}</span>
                  <input type="text" value={values.company} onChange={update('company')} autoComplete="organization" />
                </label>
              </div>

              <div className="quote-form__row">
                <label className="field">
                  <span className="field__label">
                    {t.quote.form.country}
                    <em aria-hidden="true">*</em>
                  </span>
                  <input
                    type="text"
                    value={values.country}
                    onChange={update('country')}
                    autoComplete="country-name"
                    aria-invalid={Boolean(errors.country)}
                    aria-describedby={errors.country ? 'err-country' : undefined}
                    className={errors.country ? 'has-error' : ''}
                  />
                  {errors.country ? (
                    <span className="field__error" id="err-country">
                      {errors.country}
                    </span>
                  ) : null}
                </label>

                <label className="field">
                  <span className="field__label">
                    {t.quote.form.email}
                    <em aria-hidden="true">*</em>
                  </span>
                  <input
                    type="email"
                    value={values.email}
                    onChange={update('email')}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'err-email' : undefined}
                    className={errors.email ? 'has-error' : ''}
                  />
                  {errors.email ? (
                    <span className="field__error" id="err-email">
                      {errors.email}
                    </span>
                  ) : null}
                </label>
              </div>

              <div className="quote-form__row">
                <label className="field">
                  <span className="field__label">{t.quote.form.phone}</span>
                  <input type="tel" value={values.phone} onChange={update('phone')} autoComplete="tel" />
                </label>

                <label className="field">
                  <span className="field__label">
                    {t.quote.form.product}
                    <em aria-hidden="true">*</em>
                  </span>
                  <select
                    value={values.product}
                    onChange={update('product')}
                    aria-invalid={Boolean(errors.product)}
                    aria-describedby={errors.product ? 'err-product' : undefined}
                    className={errors.product ? 'has-error' : ''}
                  >
                    <option value="">—</option>
                    {t.quote.form.productOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.product ? (
                    <span className="field__error" id="err-product">
                      {errors.product}
                    </span>
                  ) : null}
                </label>
              </div>

              <label className="field">
                <span className="field__label">{t.quote.form.quantity}</span>
                <input type="text" value={values.quantity} onChange={update('quantity')} />
              </label>

              <label className="field">
                <span className="field__label">{t.quote.form.message}</span>
                <textarea
                  rows={4}
                  value={values.message}
                  onChange={update('message')}
                  placeholder={t.quote.form.messagePlaceholder}
                />
              </label>

              <button type="submit" className="button button--primary quote-form__submit">
                {t.quote.form.submit}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
