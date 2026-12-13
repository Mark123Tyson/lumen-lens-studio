import React from 'react';
import siteConfig from '../site.config';

// Packages and prices, from site.config.js
const Packages = () => {
  const { packages, contact } = siteConfig;
  const book = (name) => {
    if (contact.whatsapp) {
      const text = encodeURIComponent(`Hello! I'm interested in the ${name} package.`);
      window.open(`https://wa.me/${contact.whatsapp}?text=${text}`, '_blank', 'noopener');
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="ll-section" aria-labelledby="packages-title">
      <h2 id="packages-title" className="ll-heading">Packages</h2>
      <div className="ll-line" />
      <div className="ll-packages">
        {packages.items.map((p) => (
          <article key={p.name} className={`ll-package${p.featured ? ' featured' : ''}`}>
            {p.featured && <span className="ll-badge">Most booked</span>}
            <h3>{p.name}</h3>
            <p className="ll-price">
              <span className="ll-currency">{packages.currency}</span> {p.price}
              <span className="ll-unit">{p.unit}</span>
            </p>
            <ul>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <button type="button" className="ll-btn" onClick={() => book(p.name)}>Book {p.name}</button>
          </article>
        ))}
      </div>
      {packages.note && <p className="ll-note">{packages.note}</p>}
    </section>
  );
};

export default Packages;
