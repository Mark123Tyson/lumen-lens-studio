import React, { useEffect, useRef, useState } from 'react';
import siteConfig from '../site.config';

// Slim "on air" strip: play button, now playing, up next, next class.
export default function OnAirBar() {
  const { onAir } = siteConfig;
  const [playing, setPlaying] = useState(false);
  const audio = useRef(null);

  useEffect(() => {
    if (!audio.current) return;
    if (playing) audio.current.play().catch(() => setPlaying(false));
    else audio.current.pause();
  }, [playing]);

  useEffect(() => {
    const play = () => { setPlaying(true); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    window.addEventListener('ll:play', play);
    return () => window.removeEventListener('ll:play', play);
  }, []);

  if (!onAir.enabled) return null;
  return (
    <div className="onair">
      <div className="onair-inner">
        <span className="onair-live"><span className="onair-dot" /> On air</span>
        <button type="button" className={`onair-play${playing ? ' is-playing' : ''}`} onClick={() => setPlaying(!playing)}
          aria-label={playing ? 'Pause the live stream' : 'Play the live stream'}>
          {playing ? '❚❚' : '►'}
        </button>
        <span className="onair-eq" aria-hidden="true" data-on={playing}><i /><i /><i /><i /></span>
        <span className="onair-now"><b>Now:</b> {onAir.nowPlaying}</span>
        <span className="onair-next"><b>Next:</b> {onAir.upNext}</span>
        {onAir.nextClass && <a className="onair-class" href="#classes">{onAir.nextClass} →</a>}
      </div>
      {onAir.streamUrl && <audio ref={audio} src={onAir.streamUrl} preload="none" />}
    </div>
  );
}
