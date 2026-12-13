import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';

// Full-screen viewer: arrows, swipe, Escape to close
export default function Lightbox({ images, index, onChange, onClose, label }) {
  const touch = useRef(null);
  useEffect(() => {
    const key = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onChange((index - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; };
  }, [index, images.length, onChange, onClose]);

  const go = (d) => onChange((index + d + images.length) % images.length);
  return createPortal(
    <div className="lb" role="dialog" aria-label={label} onClick={onClose}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - (touch.current ?? 0); if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); }}>
      <img src={images[index]} alt={`${label} ${index + 1} of ${images.length}`} onClick={(e) => e.stopPropagation()} />
      <button type="button" className="lb-btn lb-close" aria-label="Close" onClick={onClose}>×</button>
      <button type="button" className="lb-btn lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>
      <button type="button" className="lb-btn lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>
      <span className="lb-count">{index + 1} / {images.length}</span>
    </div>,
    document.body,
  );
}
