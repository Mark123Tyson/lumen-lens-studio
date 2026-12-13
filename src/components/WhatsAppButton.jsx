import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import siteConfig from '../site.config';

// Floating booking button. With a WhatsApp number in site.config.js it opens a chat;
// without one (as in the demo) it scrolls to the contact form.
const WhatsAppButton = () => {
  const { whatsapp, whatsappMessage } = siteConfig.contact;
  if (!whatsapp) {
    return (
      <a className="ll-wa" href="#contact" aria-label="Book now"
        onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
        <FaWhatsapp aria-hidden="true" /> <span>Book now</span>
      </a>
    );
  }
  return (
    <a
      className="ll-wa"
      href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappMessage)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book on WhatsApp"
    >
      <FaWhatsapp aria-hidden="true" /> <span>Book on WhatsApp</span>
    </a>
  );
};

export default WhatsAppButton;
