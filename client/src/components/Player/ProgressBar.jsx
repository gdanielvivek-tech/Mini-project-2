import styles from './ProgressBar.module.css';

export default function ProgressBar({ state, dispatch }) {
  const track = state.playlist[state.currentTrackIndex];
  const duration = track?.duration || 0;
  const progress = duration > 0 ? (state.currentTime / duration) * 100 : 0;

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${String(sec).padStart(2, '0')}`;
  };

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    dispatch({ type: 'SEEK', time: pct * duration });
  };

  return (
    <div className={styles.wrap}>
      <span className={styles.time}>{formatTime(state.currentTime)}</span>
      <div
        className={styles.track}
        onClick={handleSeek}
        style={{ position: 'relative' }}
      >
        <div className={styles.fill} style={{ width: `${progress}%` }} />
        <input
          type="range"
          min="0"
          max={duration || 1}
          value={state.currentTime}
          onChange={e => dispatch({ type: 'SEEK', time: parseFloat(e.target.value) })}
          aria-label="Seek"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: 0,
            cursor: 'pointer',
            margin: 0,
          }}
        />
      </div>
      <span className={`${styles.time} ${styles.timeRight}`}>{formatTime(duration)}</span>
    </div>
  );
}
