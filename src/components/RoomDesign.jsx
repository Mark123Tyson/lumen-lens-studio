import React, { useState } from 'react';
import siteConfig from '../site.config';
import RoomHead from './RoomHead';
import Lightbox from './Lightbox';
import { enquire } from '../lib';

export default function RoomDesign() {
  const room = siteConfig.rooms.design;
  const [view, setView] = useState(null);
  if (!room.enabled) return null;
  const images = room.works.map((_, i) => `/design/${i + 1}.jpg`);

  return (
    <section id="design" className="room room-alt" style={{ '--room': room.color }}>
      <RoomHead room={room} onCta={() => enquire(room.title, 'Hello! I would like a design done.')} />
      <div className="poster-wall">
        {room.works.map((w, i) => (
          <figure key={w} className="poster" style={{ '--tilt': `${(i % 3) - 1}deg` }}>
            <button type="button" onClick={() => setView(i)} aria-label={`Open ${w}`}>
              <img src={images[i]} alt="" loading="lazy" />
            </button>
            <figcaption>{w}</figcaption>
          </figure>
        ))}
      </div>
      {view !== null && <Lightbox images={images} index={view} onChange={setView} onClose={() => setView(null)} label="Design work" />}
    </section>
  );
}
