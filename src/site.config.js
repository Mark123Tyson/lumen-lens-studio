// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — edit this one file to set up a new studio.
//  Photos: replace the files in src/assets/ (hero, services, studio)
//  and in public/gallery/<folder>/ (1.jpg, 2.jpg, …).
// ─────────────────────────────────────────────────────────────

const siteConfig = {
  // Pick one of the themes below: 'gold', 'ocean', 'rose' or 'ember'
  theme: 'gold',

  brand: {
    name: 'Lumen & Lens',          // shown in the header logo alt text, footer and page title
    heroTitle: 'LUMEN & LENS',     // big words on the home banner
    heroAccent: 'STUDIO',          // smaller coloured line under it
    heroLines: [
      'Light • Story • Craft',
      'Photography & Videography',
      'for people and ideas worth remembering',
    ],
    heroButton: 'Explore our work',
    footerCredit: 'A design project by Mark Tyson',
  },

  about: {
    tag: 'The Studio',
    headingStart: 'Shaping',
    headingAccent: 'Light',
    headingEnd: 'Into Stories',
    values: 'Curious • Patient • Detail-Driven',
    paragraphs: [
      'Lumen & Lens is a small creative studio for portraits, events and short films. Every project starts with listening, then with light.',
      'We keep you involved from the first idea to the final frame, so the pictures feel like yours.',
    ],
    signature: 'L&L',
    signatureRole: 'The Studio Team',
  },

  // Services cards. `image` is a file name in src/assets/
  services: [
    { title: 'Portraits', image: 'portraits.jpg', desc: 'Portraits that capture personality, emotion and style.' },
    { title: 'Events', image: 'events.jpg', desc: 'Weddings, introductions, graduations and corporate events, covered with a cinematic eye.' },
    { title: 'Documentary', image: 'documentary.jpg', desc: 'Real stories told with care, for organisations and families.' },
    { title: 'Abstract', image: 'abstract.jpg', desc: 'Creative, artistic visuals for brands and campaigns.' },
    { title: 'Videography', image: 'videography.jpg', desc: 'Short films, adverts and highlight reels.' },
    { title: 'Post-Production', image: 'post-production.jpg', desc: 'Editing, colour grading and sound to finish your footage.' },
  ],

  // Gallery albums. Photos live in public/gallery/<folder>/1.jpg, 2.jpg, …
  gallery: [
    { name: 'Portraits', folder: 'portraits', count: 6 },
    { name: 'Events', folder: 'events', count: 6 },
    { name: 'Documentary', folder: 'documentary', count: 6 },
    { name: 'Abstract', folder: 'abstract', count: 6 },
    { name: 'Videography', folder: 'videography', count: 6 },
    { name: 'Post-Production', folder: 'post-production', count: 6 },
  ],

  // Packages and prices. Set `featured: true` on the one to highlight.
  packages: {
    currency: 'UGX',
    note: 'Prices are examples. Every booking is confirmed after a short chat about your day.',
    items: [
      { name: 'Essential', price: '350,000', unit: 'per session', features: ['1-hour shoot', '1 location', '15 edited photos', 'Online gallery'] },
      { name: 'Signature', price: '900,000', unit: 'per event', featured: true, features: ['Up to 5 hours', '2 locations', '80 edited photos', '1-minute highlight video', 'Online gallery'] },
      { name: 'Premium', price: '2,000,000', unit: 'per event', features: ['Full day', 'Photo and video team', '200+ edited photos', '5-minute film', 'Printed album'] },
    ],
  },

  // Sample content: `sample: true` shows a "Sample" label so nothing is mistaken for a real review.
  testimonials: {
    sample: true,
    items: [
      { quote: 'They made everyone feel relaxed, and the photos came back within a week.', name: 'Sample client', role: 'Wedding, Kampala' },
      { quote: 'Our launch video looked better than we imagined. Clear plan, no surprises.', name: 'Sample client', role: 'Product launch' },
      { quote: 'Patient with our children and quick with the edits. We will book again.', name: 'Sample client', role: 'Family portraits' },
    ],
  },

  faqs: [
    { q: 'How soon do we get our photos?', a: 'Portrait sessions in about 5 working days; events in about 2 weeks.' },
    { q: 'Do you travel outside Kampala?', a: 'Yes. Travel and accommodation are added to the package price.' },
    { q: 'How do we book?', a: 'Send a WhatsApp message or the contact form with your date. A deposit secures the date.' },
    { q: 'Can we get the raw files?', a: 'Edited photos are included in every package. Raw files can be added on request.' },
  ],

  contact: {
    heading: ['Your', 'Vision', 'Realized'],
    intro: "Tell us about your idea, your day or your story. We'd love to help you capture it.",
    email: 'hello@example.com',
    location: 'Kampala, Uganda',
    // WhatsApp number in international format, digits only, e.g. '2567XXXXXXXX'. Leave empty to hide the button.
    whatsapp: '',
    whatsappMessage: 'Hello! I would like to book a shoot.',
    socials: {
      instagram: 'https://instagram.com',
      facebook: 'https://facebook.com',
      tiktok: 'https://tiktok.com',
      youtube: 'https://youtube.com',
    },
  },
};

// Colour themes. Each one sets the accent colour and the dark background tones.
export const themes = {
  gold:  { accent: '#d4af37', accentRgb: '212, 175, 55',  bg: '#050811', bgRgb: '5, 8, 17',   surface: '#0a0e1a', surfaceRgb: '13, 17, 29' },
  ocean: { accent: '#3cc8b4', accentRgb: '60, 200, 180',  bg: '#04100f', bgRgb: '4, 16, 15',  surface: '#0a1a1a', surfaceRgb: '10, 26, 26' },
  rose:  { accent: '#e39aa8', accentRgb: '227, 154, 168', bg: '#100810', bgRgb: '16, 8, 16',  surface: '#1a0f19', surfaceRgb: '26, 15, 25' },
  ember: { accent: '#ff7a45', accentRgb: '255, 122, 69',  bg: '#0d0806', bgRgb: '13, 8, 6',   surface: '#1a110c', surfaceRgb: '26, 17, 12' },
};

export default siteConfig;
