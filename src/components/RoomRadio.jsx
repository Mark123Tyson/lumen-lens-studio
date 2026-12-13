import React from 'react';
import siteConfig from '../site.config';
import RoomHead from './RoomHead';
import { enquire, money } from '../lib';

export default function RoomRadio() {
  const room = siteConfig.rooms.radio;
  const { onAir } = siteConfig;
  if (!room.enabled) return null;
  const s = room.studio;

  return (
    <section id="radio" className="room room-dark" style={{ '--room': room.color }}>
      <RoomHead room={room} />
      <div className="radio-grid">
        <div className="player-card">
          <p className="player-live"><span className="onair-dot" /> Live now</p>
          <img src="/podcast/1.jpg" alt="" />
          <h3>{onAir.nowPlaying}</h3>
          <p className="player-next">Up next: {onAir.upNext}</p>
          <button type="button" className="btn btn-room" onClick={() => window.dispatchEvent(new Event('ll:play'))}>Listen live ▶</button>
        </div>

        <div className="schedule">
          <h3>This week</h3>
          <ul>
            {room.schedule.map((x) => (
              <li key={x.show}>
                <span className="sch-time">{x.time}</span>
                <span className="sch-show"><b>{x.show}</b><small>{x.host}</small></span>
                <span className="sch-days">{x.days}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="studio-card">
          <h3>Hire the studio</h3>
          <p className="studio-price">{money(s.price)}<small>{s.unit} · {s.minimum}</small></p>
          <ul>{s.included.map((x) => <li key={x}>{x}</li>)}</ul>
          <button type="button" className="btn btn-room" onClick={() => enquire('the podcast studio', 'Hello! I would like to book the podcast studio.')}>{room.button}</button>
        </div>
      </div>

      <h3 className="episodes-title">Latest episodes</h3>
      <div className="episodes">
        {room.episodes.map((e) => {
          const Tag = e.link ? 'a' : 'div';
          return (
            <Tag key={e.title} className="episode" {...(e.link ? { href: e.link, target: '_blank', rel: 'noopener noreferrer' } : {})}>
              <img src={`/podcast/${e.cover}.jpg`} alt="" loading="lazy" />
              <div>
                <small>{e.show} · {e.length}</small>
                <b>{e.title}</b>
              </div>
            </Tag>
          );
        })}
      </div>
    </section>
  );
}
