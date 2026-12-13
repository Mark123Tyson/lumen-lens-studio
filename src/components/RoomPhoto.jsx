import React, { useState } from 'react';
import siteConfig from '../site.config';
import RoomHead from './RoomHead';
import Lightbox from './Lightbox';
import { enquire } from '../lib';

export default function RoomPhoto() {
  const room = siteConfig.rooms.photoVideo;
  const [album, setAlbum] = useState(0);
  const [view, setView] = useState(null);
  if (!room.enabled) return null;
  const a = room.gallery[album];
  const images = Array.from({ length: a.count }, (_, i) => `/gallery/${a.folder}/${i + 1}.jpg`);

  return (
    <section id="photo-video" className="room" style={{ '--room': room.color }}>
      <RoomHead room={room} onCta={() => enquire(room.title, 'Hello! I would like to book a photo or video shoot.')} />
      <div className="tabs" role="tablist" aria-label="Gallery albums">
        {room.gallery.map((g, i) => (
          <button key={g.folder} type="button" role="tab" aria-selected={album === i}
            className={`tab${album === i ? ' active' : ''}`} onClick={() => setAlbum(i)}>{g.name}</button>
        ))}
      </div>
      <div className="photo-grid">
        {images.map((src, i) => (
          <button key={src} type="button" className={`photo-cell c${i}`} onClick={() => setView(i)} aria-label={`Open ${a.name} ${i + 1}`}>
            <img src={src} alt="" loading="lazy" />
          </button>
        ))}
      </div>
      {view !== null && <Lightbox images={images} index={view} onChange={setView} onClose={() => setView(null)} label={a.name} />}
    </section>
  );
}
