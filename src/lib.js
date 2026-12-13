import siteConfig from './site.config';

// Opens WhatsApp with a message when a number is set; otherwise jumps to the form with the topic chosen.
export function enquire(topic, message) {
  const { whatsapp } = siteConfig.contact;
  if (whatsapp) {
    const text = encodeURIComponent(message || `Hello! I'm interested in ${topic}.`);
    window.open(`https://wa.me/${whatsapp}?text=${text}`, '_blank', 'noopener');
    return;
  }
  window.dispatchEvent(new CustomEvent('ll:topic', { detail: topic }));
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
}

export const money = (amount) => `${siteConfig.currency} ${amount}`;
