import React from 'react';

// Shared heading + included / ideal-for lists for each room
export default function RoomHead({ room, children, onCta }) {
  return (
    <div className="room-head">
      <div>
        <p className="room-num">{room.number}</p>
        <h2>{room.title}</h2>
        <p className="room-intro">{room.intro}</p>
        {onCta && <button type="button" className="btn btn-room" onClick={onCta}>{room.button}</button>}
      </div>
      {room.included && (
        <div className="room-lists">
          <div>
            <h3>What's included</h3>
            <ul>{room.included.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h3>Ideal for</h3>
            <ul>{room.idealFor.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
