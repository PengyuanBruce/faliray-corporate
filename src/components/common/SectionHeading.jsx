/**
 * Section heading with the drafting-sheet annotation pattern:
 * mono index + hairline rule, then the display headline, then optional lede.
 */
export default function SectionHeading({ eyebrow, title, lede, tone = 'ink', align = 'left', id }) {
  return (
    <header className={`section-heading section-heading--${tone} section-heading--${align}`} data-component="section-heading">
      {eyebrow ? (
        <p className="section-eyebrow">
          <span className="section-eyebrow__index">{eyebrow}</span>
          <span className="section-eyebrow__rule" aria-hidden="true" />
        </p>
      ) : null}
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {lede ? <p className="section-lede">{lede}</p> : null}
    </header>
  );
}
