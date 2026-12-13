// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS: edit this one file to set up a new studio.
//  Each "room" (photo & video, design, radio & podcast, classes)
//  can be switched off with `enabled: false`.
//  Pictures: src/assets/ (hero and room images) and public/ folders
//  (gallery/, design/, podcast/). See README.md.
// ─────────────────────────────────────────────────────────────

const siteConfig = {
  brand: {
    name: 'Lumen & Lens',
    short: 'L&L',
    tagline: 'Creative studio · Kampala',
    heroTitle: ['Make it seen.', 'Make it heard.'],
    heroText: 'Photography, video, design, radio and podcasting under one roof, plus classes that teach you to do it yourself.',
    footerCredit: 'A design project by Mark Tyson',
  },

  // The strip at the very top. Put a live stream link in streamUrl to make the play button play it.
  onAir: {
    enabled: true,
    nowPlaying: 'Creative Mornings with the studio team',
    upNext: 'The Edit Room · 11:00',
    streamUrl: '',
    nextClass: 'Photography Basics starts 12 January',
  },

  rooms: {
    photoVideo: {
      enabled: true,
      number: '01',
      title: 'Photo & Video',
      color: '#ff5a36',
      image: 'events.jpg',
      intro: 'Portraits, events, campaigns and short films, planned with you and finished with care.',
      included: ['Shoot planning and shot list', 'Photographer or film crew', 'Editing and colour grading', 'Online gallery or video files', 'Delivery in 5 to 14 days'],
      idealFor: ['Weddings and introductions', 'Graduations and parties', 'Company profiles', 'Product launches', 'Music videos'],
      button: 'Book a shoot',
      // public/gallery/<folder>/1.jpg, 2.jpg …
      gallery: [
        { name: 'Portraits', folder: 'portraits', count: 6 },
        { name: 'Events', folder: 'events', count: 6 },
        { name: 'Documentary', folder: 'documentary', count: 6 },
        { name: 'Videography', folder: 'videography', count: 6 },
      ],
    },

    design: {
      enabled: true,
      number: '02',
      title: 'Graphic Design',
      color: '#6b4ef6',
      intro: 'Logos, posters, flyers and full brand kits that look right on a phone screen and on a billboard.',
      included: ['A short brief call', 'Two first ideas to choose from', 'Two rounds of changes', 'Print and social media files', 'Your own copy of every file'],
      idealFor: ['New businesses', 'Events and concerts', 'Churches and schools', 'Social media pages', 'Product packaging'],
      button: 'Start a design',
      // public/design/1.jpg … with a caption for each
      works: ['Sound System poster', 'Open Day flyer', 'New Wave album art', 'Live Session poster', 'Brand kit', 'Fresh Print flyer', 'City Nights poster', 'Market Week banner'],
    },

    radio: {
      enabled: true,
      number: '03',
      title: 'Radio & Podcast',
      color: '#e11d48',
      intro: 'Our online station and podcast studio. Listen to our shows, or book the studio and leave with your episode recorded.',
      button: 'Book the studio',
      // Weekly schedule
      schedule: [
        { time: '07:00', show: 'Creative Mornings', host: 'Studio team', days: 'Mon–Fri' },
        { time: '11:00', show: 'The Edit Room', host: 'Guest editors', days: 'Mon, Wed' },
        { time: '15:00', show: 'Studio Talks', host: 'Local creators', days: 'Tue, Thu' },
        { time: '20:00', show: 'Kampala Nights', host: 'Music mix', days: 'Fri, Sat' },
      ],
      // Latest episodes: cover = public/podcast/<n>.jpg; link can point to Spotify, YouTube or Apple Podcasts
      episodes: [
        { title: 'Starting a creative business with one camera', show: 'Studio Talks', length: '38 min', cover: 3, link: '' },
        { title: 'Colour grading on a phone', show: 'The Edit Room', length: '24 min', cover: 2, link: '' },
        { title: 'Why every brand needs a sound', show: 'Creative Mornings', length: '31 min', cover: 1, link: '' },
      ],
      studio: {
        price: '80,000',
        unit: 'per hour',
        minimum: '2-hour minimum',
        included: ['Up to 4 microphones and guests', 'A sound engineer for the session', 'Two cameras for video podcasts', 'Your audio and video files the same day'],
      },
    },

    classes: {
      enabled: true,
      number: '04',
      title: 'Classes',
      color: '#0ea5a4',
      intro: 'Small, hands-on classes on weekends and evenings. Bring a phone or a camera; we supply the rest.',
      button: 'Enrol',
      courses: [
        { name: 'Photography Basics', level: 'Beginner', length: '4 Saturdays', starts: '12 January', fee: '250,000' },
        { name: 'Mobile Video & Editing', level: 'Beginner', length: '3 weeks, evenings', starts: '19 January', fee: '200,000' },
        { name: 'Design with Canva & Photoshop', level: 'Beginner to intermediate', length: '4 weeks, evenings', starts: '26 January', fee: '300,000' },
        { name: 'Start Your Podcast', level: 'Beginner', length: '2 Saturdays', starts: '2 February', fee: '180,000' },
      ],
    },
  },

  currency: 'UGX',

  contact: {
    email: 'hello@example.com',
    location: 'Kampala, Uganda',
    hours: 'Mon–Sat, 8:00–19:00',
    // WhatsApp number in international format, digits only, e.g. '2567XXXXXXXX'. Empty = buttons go to the form.
    whatsapp: '',
    socials: {
      instagram: 'https://instagram.com',
      tiktok: 'https://tiktok.com',
      youtube: 'https://youtube.com',
      facebook: 'https://facebook.com',
    },
  },
};

export default siteConfig;
