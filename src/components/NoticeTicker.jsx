import { useEffect, useState } from 'react';
import { NOTICES } from '../data/collegeData';

export function NoticeTicker({ onNavigate }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) {
      return undefined;
    }
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % NOTICES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused]);

  const current = NOTICES[index];

  return (
    <div className="notice-ticker" role="region" aria-label="Latest Announcements">
      <div className="container notice-ticker-inner">
        <span className="notice-ticker-badge">{current.category}</span>
        <button
          type="button"
          className="notice-ticker-text"
          onClick={() => onNavigate(current.target)}
        >
          {current.text}
        </button>
        <div className="notice-ticker-controls">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIndex((prev) => (prev - 1 + NOTICES.length) % NOTICES.length)}
            aria-label="Previous announcement"
          >
            Prev
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
          >
            {paused ? 'Play' : 'Pause'}
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIndex((prev) => (prev + 1) % NOTICES.length)}
            aria-label="Next announcement"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
