import React, { useEffect, useState } from 'react';
import siteConfig from '../site.config';
import { enquire } from '../lib';

// Optional: VITE_WEB3FORMS_KEY in .env (or the Vercel dashboard) makes the form send email.
const FORM_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

export default function Contact() {
  const { rooms, contact } = siteConfig;
  const topics = [
    ...Object.values(rooms).filter((r) => r.enabled).map((r) => r.title),
    'Something else',
  ];
  const [topic, setTopic] = useState(topics[0]);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    const pick = (e) => {
      const match = topics.find((t) => e.detail.toLowerCase().includes(t.toLowerCase().split(' ')[0]));
      setTopic(match || 'Something else');
    };
    window.addEventListener('ll:topic', pick);
    return () => window.removeEventListener('ll:topic', pick);
  });

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      if (FORM_KEY) {
        const body = new FormData(e.target);
        body.append('access_key', FORM_KEY);
        const res = await (await fetch('https://api.web3forms.com/submit', { method: 'POST', body })).json();
        if (!res.success) throw new Error(res.message);
      } else {
        await new Promise((r) => setTimeout(r, 500));
      }
      setStatus('sent');
      e.target.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="contact">
      <div className="contact-text">
        <p className="eyebrow">Not sure what you need?</p>
        <h2>Tell us the idea. We'll suggest the room.</h2>
        <p>Describe your project, event or the skill you want to learn, and we will reply with a plan and a price.</p>
        <ul className="contact-facts">
          <li><b>Email</b><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          <li><b>Studio</b>{contact.location}</li>
          <li><b>Open</b>{contact.hours}</li>
        </ul>
        <button type="button" className="btn btn-wa" onClick={() => enquire('a project', 'Hello! I have a project in mind.')}>
          {contact.whatsapp ? 'Chat on WhatsApp' : 'Chat with us'}
        </button>
      </div>

      <form className="contact-form" onSubmit={submit}>
        <fieldset>
          <legend>I'm interested in</legend>
          <div className="chips">
            {topics.map((t) => (
              <label key={t} className={`chip${topic === t ? ' on' : ''}`}>
                <input type="radio" name="interest" value={t} checked={topic === t} onChange={() => setTopic(t)} />{t}
              </label>
            ))}
          </div>
        </fieldset>
        <label>Name<input name="name" required autoComplete="name" /></label>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Tell us more<textarea name="message" rows="4" required /></label>
        <button type="submit" className="btn btn-dark" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send'}
        </button>
        {status === 'sent' && <p className="form-msg">{FORM_KEY ? 'Thank you, we will reply soon.' : 'Demo form: nothing was sent, but this is what visitors will see.'}</p>}
        {status === 'error' && <p className="form-msg err">That didn't send. Please email us instead.</p>}
      </form>
    </section>
  );
}
