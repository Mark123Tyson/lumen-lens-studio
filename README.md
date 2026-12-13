# Lumen & Lens Studio — photography and videography website template

A ready-made website for photographers, videographers and event studios, built by Mark Tyson.
Live demo: https://lumen-lens-studio.vercel.app

Lumen & Lens is a fictional studio. The demo images are generated placeholders and the reviews are marked as samples.

## What's included

- Home banner, services, gallery albums with a full-screen photo viewer (swipe on phones), packages and prices, about, sample reviews, FAQ and a contact form
- WhatsApp booking button and "Book" buttons on every package
- Four colour themes: `gold`, `ocean`, `rose`, `ember`
- Works on phones, tablets and desktops

## Set up a new studio in about 30 minutes

1. **Settings** — open `src/site.config.js` and change the name, tagline, services, packages and prices, reviews, FAQ, email, location and social links. Pick a `theme`.
2. **WhatsApp** — put the studio's number in `contact.whatsapp` in international format, digits only (for example `2567XXXXXXXX`). The floating button and package buttons then open a WhatsApp chat.
3. **Photos**
   - `src/assets/hero.jpg` — home banner
   - `src/assets/<service>.jpg` — one image per service (file names are set in the settings)
   - `src/assets/studio.jpg` — about section
   - `src/assets/logo.png` — logo
   - `public/gallery/<folder>/1.jpg, 2.jpg, …` — gallery albums; set each album's `folder` and `count` in the settings
4. **Contact form** — create a free key at web3forms.com and add it to a `.env` file (or the hosting dashboard) as `REACT_APP_WEB3FORMS_KEY=your-key`. Without a key the form runs as a demo.
5. **Publish** — push to GitHub and import the repository on Vercel.

## Run it locally

```
npm install
npm start
```
