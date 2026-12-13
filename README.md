# Lumen & Lens: creative studio website template

A ready-made website for creative studios (photography, video, graphic design, radio and podcasting, and classes), built by Mark Tyson.
Live demo: https://lumen-lens-studio.vercel.app

Lumen & Lens is a fictional studio. All pictures, posters, shows and prices in the demo are placeholders.

## What's included

A bright "creative hub" with four rooms, each one switchable on or off:

- **01 Photo & Video**: what's included, ideal for, gallery albums with a full-screen viewer (swipe on phones)
- **02 Graphic Design**: a poster wall of sample work
- **03 Radio & Podcast**: live player card, weekly schedule, latest episodes and podcast-studio hire
- **04 Classes**: course cards with start date, level, length, fee and an Enrol button
- An on-air strip at the top (plays a live stream if you add its link), a "Not sure what you need?" form with topic chips, and WhatsApp enquiries

## Set up a new studio

1. **Settings**: open `src/site.config.js` and change the name, headline, rooms, prices, schedule, episodes, classes and contact details. Turn a room off with `enabled: false` (for a photo-only studio, a radio station or a training school).
2. **WhatsApp**: put the number in `contact.whatsapp` in international format, digits only (for example `2567XXXXXXXX`). Every Book, Enrol and Chat button then opens a WhatsApp chat with a ready-made message.
3. **Live radio**: put the stream link in `onAir.streamUrl` to make the play buttons play it.
4. **Pictures**
   - `public/gallery/<folder>/1.jpg, 2.jpg, …`: photo albums (set `folder` and `count` in the settings)
   - `public/design/1.jpg …`: design work, in the same order as `works` in the settings
   - `public/podcast/1.jpg …`: show and episode covers
   - `src/assets/events.jpg`, `portraits.jpg`: home-page tiles
5. **Contact form**: create a free key at web3forms.com and add `VITE_WEB3FORMS_KEY=your-key` to a `.env` file or the Vercel dashboard. Without it the form runs as a demo.
6. **Publish**: push to GitHub; Vercel deploys it.

## Run it locally

```
npm install
npm run dev
```
