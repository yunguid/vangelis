import React from 'react';

const icon = (children) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">{children}</svg>
);
const PREVIOUS_ICON = icon(<><rect x="6" y="6" width="2" height="12" rx="0.5" /><path d="M18 6.5v11L9.5 12z" /></>);
const NEXT_ICON = icon(<><rect x="16" y="6" width="2" height="12" rx="0.5" /><path d="M6 6.5v11l8.5-5.5z" /></>);
const PLAY_ICON = icon(<path d="M8 5.5v13L18.5 12z" />);
const PAUSE_ICON = icon(<><rect x="7" y="6" width="3.5" height="12" rx="0.5" /><rect x="13.5" y="6" width="3.5" height="12" rx="0.5" /></>);
/** What is playing, and its transport: back, play or pause, forward and the piece's name. */
const NowPlaying = ({ title, composer, isPlaying, isLoading, onToggle, onPrevious, onNext }) => (
  <div className="now-playing" role="group" aria-label="Now playing">
    <button type="button" className="btn btn--icon now-playing__button" aria-label="Previous piece" title="Previous piece" onClick={onPrevious}>
      {PREVIOUS_ICON}
    </button>
    <button
      type="button"
      className="btn btn--icon now-playing__button"
      aria-label={isPlaying ? 'Pause' : 'Play'}
      title={isPlaying ? 'Pause' : 'Play'}
      onClick={onToggle}
      disabled={isLoading}
    >
      {isPlaying ? PAUSE_ICON : PLAY_ICON}
    </button>
    <button type="button" className="btn btn--icon now-playing__button" aria-label="Next piece" title="Next piece" onClick={onNext}>
      {NEXT_ICON}
    </button>
    <p className="now-playing__title" aria-live="polite">
      <span className="now-playing__name">{title}</span>
      {composer && <span className="now-playing__composer">{composer}</span>}
    </p>
  </div>
);

export default React.memo(NowPlaying);
