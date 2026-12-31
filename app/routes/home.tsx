/*
 * SPDX-FileCopyrightText: © 2026-Present IKI Systems
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import type { MetaArgs } from 'react-router';
import { headFor } from '../head';
import { asset } from '../lib/asset';
import { useLocaleApi } from '../lib/locale';
import type { Copy } from '../../src/content/copy';
import s from './home.module.css';

/**
 * The company page: brand mark, wordmark, tagline, a short statement of
 * principle, and one card per product.
 *
 * The statement is `copy.home.intro`: one heading and a list of paragraphs,
 * rendered in the hero under the tagline. It maps over `paragraphs`, so a
 * reworded or added paragraph is a copy.json edit and nothing else.
 *
 * The card list maps over `copy.home.products`, so shipping another product is
 * an entry in copy.json and nothing else — no markup to clone, no class to
 * name. The flex column and its `gap` already stack N of them.
 *
 * A live card is a single `<a>` wrapping the whole row, which is why everything
 * inside it is a `<span>`: an `<h2>` or a `<p>` inside an anchor is invalid
 * HTML. A card with no `href` is coming soon: it stays a `<div>`, carries its
 * status from copy, and has no arrow. The icons are decorative (`alt=""`)
 * because the product name sits right next to them as text.
 */
export const meta = ({ location }: MetaArgs) => headFor(location.pathname);

type Product = Copy['home']['products'][number];

function ProductCardBody({ product }: { product: Product }) {
  const status = 'status' in product ? product.status : '';
  return (
    <span className="product-card__head">
      <img
        className="product-card__icon"
        src={asset(product.icon)}
        alt=""
        width={56}
        height={56}
      />
      <span className="product-card__copy">
        <span className="product-card__title">{product.title}</span>
        {status ? <span className="product-card__status">{status}</span> : null}
        <span className="product-card__body">{product.body}</span>
      </span>
      {status ? null : (
        <span className="product-card__arrow" aria-hidden="true">
          &rarr;
        </span>
      )}
    </span>
  );
}

export default function Home() {
  const { copy } = useLocaleApi();

  return (
    <app-home className={s.home}>
      <div className="hero">
        <img
          className="hero__mark"
          src={asset(copy.app.brandMark)}
          alt=""
          width={72}
          height={72}
        />
        <h1 className="hero__wordmark">{copy.home.wordmark}</h1>
        <p className="hero__tagline">{copy.home.tagline}</p>
        <div className="hero__intro">
          <h2>{copy.home.intro.heading}</h2>
          {copy.home.intro.paragraphs.map(text => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>

      <div className="product-list">
        {copy.home.products.map(product =>
          'href' in product && product.href ? (
            <a className="product-card" href={product.href} key={product.title}>
              <ProductCardBody product={product} />
            </a>
          ) : (
            <div className="product-card product-card--soon" key={product.title}>
              <ProductCardBody product={product} />
            </div>
          ),
        )}
      </div>
    </app-home>
  );
}
