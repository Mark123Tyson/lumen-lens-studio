import React, { useState } from 'react';
import siteConfig from '../site.config';

// Testimonials and FAQ, from site.config.js
const Testimonials = () => {
  const { testimonials, faqs } = siteConfig;
  const [open, setOpen] = useState(0);

  return (
    <section className="ll-section" aria-labelledby="kind-words-title">
      <h2 id="kind-words-title" className="ll-heading">Kind Words</h2>
      <div className="ll-line" />
      {testimonials.sample && <p className="ll-note">Sample reviews for demonstration</p>}
      <div className="ll-quotes">
        {testimonials.items.map((t, i) => (
          <figure key={i} className="ll-quote">
            <blockquote>“{t.quote}”</blockquote>
            <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
          </figure>
        ))}
      </div>

      <h2 className="ll-heading ll-heading-sm">Questions</h2>
      <div className="ll-line" />
      <div className="ll-faq">
        {faqs.map((f, i) => (
          <div key={f.q} className={`ll-faq-item${open === i ? ' open' : ''}`}>
            <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{f.q}</span><span className="ll-faq-icon" aria-hidden="true">{open === i ? '−' : '+'}</span>
            </button>
            {open === i && <p>{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
