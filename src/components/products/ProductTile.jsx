import { asset } from '../../lib/asset';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Catalogue tile for a live Alibaba.com listing. The whole tile is one link to the
 * store product page, so the image itself is the hyperlink the buyer expects.
 * Images are the store's own CDN thumbnails; a local placeholder covers failures.
 */
export default function ProductTile({ item, groupLabel, labels }) {
  const [failed, setFailed] = useState(false);
  const thumb = failed ? asset('assets/images/placeholder.svg') : `${item.m}_300x300.jpg`;

  return (
    <article className="tile" data-component="catalog-tile">
      <a
        className="tile__link"
        href={item.u}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${item.t} — ${labels.view}`}
      >
        <span className="tile__media">
          <img
            src={thumb}
            alt={item.t}
            width="300"
            height="300"
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        </span>
        <span className="tile__body">
          <span className="tile__group">{groupLabel}</span>
          <span className="tile__title">{item.t}</span>
          <span className="tile__meta">
            <span className="tile__price">
              <span className="tile__meta-key">{labels.priceLabel}</span>
              {item.p}
            </span>
            <span className="tile__moq">
              <span className="tile__meta-key">{labels.moqLabel}</span>
              {item.q}
            </span>
          </span>
          <span className="tile__cta">
            {labels.view}
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </span>
      </a>
    </article>
  );
}
