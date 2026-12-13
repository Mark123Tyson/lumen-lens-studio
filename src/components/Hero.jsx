import React from 'react';
import siteConfig from '../site.config';
import { asset } from '../imageAssets';

const tiles = [
  ['photoVideo', 'photo-video', 'events.jpg'],
  ['design', 'design', null],
  ['radio', 'radio', null],
  ['classes', 'classes', 'portraits.jpg'],
];

export default function Hero() {
  const { brand, rooms } = siteConfig;
  return (
    <section className="hero" id="top">
      <div className="hero-text">
        <p className="eyebrow">{brand.tagline}</p>
        <h1>{brand.heroTitle.map((l, i) => <span key={i}>{l}</span>)}</h1>
        <p className="hero-lead">{brand.heroText}</p>
        <div className="hero-ctas">
          <a className="btn btn-dark" href="#contact">Start a project</a>
          {rooms.classes.enabled && <a className="btn btn-line" href="#classes">See classes</a>}
        </div>
      </div>
      <div className="hero-tiles">
        {tiles.filter(([k]) => rooms[k].enabled).map(([k, id, img]) => {
          const r = rooms[k];
          return (
            <a key={k} href={`#${id}`} className={`tile tile-${id}`} style={{ '--room': r.color }}>
              {img && <img src={asset(img)} alt="" />}
              {k === 'design' && <span className="tile-art tile-art-design" aria-hidden="true" />}
              {k === 'radio' && <span className="tile-art tile-art-radio" aria-hidden="true" />}
              <span className="tile-label"><b>{r.number}</b> {r.title}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
