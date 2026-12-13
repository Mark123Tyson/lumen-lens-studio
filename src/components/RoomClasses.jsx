import React from 'react';
import siteConfig from '../site.config';
import RoomHead from './RoomHead';
import { enquire, money } from '../lib';

export default function RoomClasses() {
  const room = siteConfig.rooms.classes;
  if (!room.enabled) return null;
  return (
    <section id="classes" className="room" style={{ '--room': room.color }}>
      <RoomHead room={room} />
      <div className="courses">
        {room.courses.map((c) => (
          <article key={c.name} className="course">
            <p className="course-start">Starts {c.starts}</p>
            <h3>{c.name}</h3>
            <dl>
              <div><dt>Level</dt><dd>{c.level}</dd></div>
              <div><dt>Length</dt><dd>{c.length}</dd></div>
              <div><dt>Fee</dt><dd>{money(c.fee)}</dd></div>
            </dl>
            <button type="button" className="btn btn-room" onClick={() => enquire(`the ${c.name} class`, `Hello! I would like to enrol in ${c.name} (starts ${c.starts}).`)}>
              {room.button}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
