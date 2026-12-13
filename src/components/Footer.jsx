import React from 'react';
import { FaInstagram, FaTiktok, FaYoutube, FaFacebook } from 'react-icons/fa';
import siteConfig from '../site.config';

export default function Footer() {
  const { brand, contact } = siteConfig;
  const icons = { instagram: FaInstagram, tiktok: FaTiktok, youtube: FaYoutube, facebook: FaFacebook };
  return (
    <footer className="ftr">
      <div className="ftr-top">
        <span className="hdr-mark">{brand.short}</span>
        <p>{brand.name} · {contact.location} · {contact.hours}</p>
        <div className="ftr-social">
          {Object.entries(contact.socials).filter(([, url]) => url).map(([k, url]) => {
            const Icon = icons[k];
            return Icon ? <a key={k} href={url} target="_blank" rel="noopener noreferrer" aria-label={k}><Icon /></a> : null;
          })}
        </div>
      </div>
      <p className="ftr-credit">© {new Date().getFullYear()} {brand.name} · <a href="https://marktyson.vercel.app" target="_blank" rel="noopener noreferrer">{brand.footerCredit}</a></p>
    </footer>
  );
}
