'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FadeUp } from './FadeUp';

type Property = {
  name: string;
  loc: string;
  apy: string;
  sqft: string;
  valuation: string;
  price: string;
  funded: number;
  status: 'live' | 'tokenizing';
  img: string;
  category: 'residential' | 'commercial';
};

const properties: Property[] = [
  {
    name: 'Pacific Skyline Tower',
    loc: 'Lima · Peru',
    apy: '8.9%',
    sqft: '2,400',
    valuation: '$1.2M',
    price: '$100',
    funded: 78,
    status: 'live',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=80&auto=format&fit=crop',
    category: 'residential',
  },
  {
    name: 'Mediterraneo Loft',
    loc: 'Barcelona · Spain',
    apy: '7.6%',
    sqft: '1,180',
    valuation: '$680k',
    price: '$100',
    funded: 32,
    status: 'tokenizing',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80&auto=format&fit=crop',
    category: 'residential',
  },
  {
    name: 'Highline Commercial Suite',
    loc: 'New York · USA',
    apy: '10.2%',
    sqft: '5,200',
    valuation: '$3.8M',
    price: '$250',
    funded: 92,
    status: 'live',
    img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80&auto=format&fit=crop',
    category: 'commercial',
  },
];

const tabs = ['All', 'Residential', 'Commercial'] as const;
type Tab = (typeof tabs)[number];

export function Properties() {
  const [active, setActive] = useState<Tab>('All');

  const filtered = properties.filter((p) => {
    if (active === 'All') return true;
    if (active === 'Residential') return p.category === 'residential';
    return p.category === 'commercial';
  });

  return (
    <section className="props" id="properties">
      <div className="container">
        <div className="props-head">
          <div>
            <FadeUp className="section-tag">Featured listings</FadeUp>
            <FadeUp as="h2" className="section-title" delay={1}>
              Properties you can
              <br />
              <span className="accent">own a piece of</span> today.
            </FadeUp>
          </div>
          <FadeUp className="right-cta" delay={2}>
            <div className="props-tabs" role="tablist">
              {tabs.map((t) => (
                <button
                  key={t}
                  className={active === t ? 'active' : ''}
                  role="tab"
                  onClick={() => setActive(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </FadeUp>
        </div>

        <div className="prop-grid">
          {filtered.map((p, i) => (
            <FadeUp
              as="article"
              key={p.name}
              className="prop"
              delay={(i || undefined) as 1 | 2 | undefined}
            >
              <div className="prop-imgwrap">
                <Image
                  className="prop-img"
                  alt={p.name}
                  src={p.img}
                  width={900}
                  height={675}
                  loading="lazy"
                />
                <span className={`prop-tag ${p.status}`}>
                  {p.status === 'live' ? 'Live' : 'Tokenizing'}
                </span>
              </div>
              <div className="prop-body">
                <div className="prop-loc">{p.loc}</div>
                <h3 className="prop-name">{p.name}</h3>
                <div className="prop-meta">
                  <div>
                    <span className="m-val">{p.apy}</span>
                    <span className="m-lab">APY</span>
                  </div>
                  <div>
                    <span className="m-val">{p.sqft}</span>
                    <span className="m-lab">sqft</span>
                  </div>
                  <div>
                    <span className="m-val">{p.valuation}</span>
                    <span className="m-lab">Valuation</span>
                  </div>
                </div>
                <div className="prop-foot">
                  <div className="prop-price">
                    {p.price}
                    <span className="per">/token</span>
                  </div>
                  <div className="prop-progress">
                    <div className="prop-progress-bar">
                      <div
                        className="prop-progress-fill"
                        style={{ width: `${p.funded}%` }}
                      />
                    </div>
                    <div className="prop-progress-lab">{p.funded}% funded</div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
