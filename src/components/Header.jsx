import React, { useState } from 'react';
import siteConfig from '../site.config';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { rooms, brand } = siteConfig;
  const links = [
    rooms.photoVideo.enabled && ['photo-video', 'Photo & Video'],
    rooms.design.enabled && ['design', 'Design'],
    rooms.radio.enabled && ['radio', 'Radio & Podcast'],
    rooms.classes.enabled && ['classes', 'Classes'],
    ['contact', 'Contact'],
  ].filter(Boolean);

  return (
    <header className="hdr">
      <a href="#top" className="hdr-brand" aria-label={`${brand.name} home`}>
        <span className="hdr-mark">{brand.short}</span>
        <span className="hdr-name">{brand.name}</span>
      </a>
      <button type="button" className="hdr-burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      <nav className={`hdr-nav${open ? ' open' : ''}`}>
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
