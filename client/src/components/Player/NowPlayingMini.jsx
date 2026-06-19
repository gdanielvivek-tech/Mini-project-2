import Equalizer from '../Equalizer/Equalizer.jsx';
import styles from './NowPlayingMini.module.css';

export default function NowPlayingMini({ track, isPlaying, onClick }) {
  if (!track) {
    return (
      <div className={styles.placeholder}>
        <div className={styles.placeholderCover} />
        <span className={styles.placeholderText}>No track selected</span>
      </div>
    );
  }

  return (
    <div className={styles.mini} onClick={onClick} role="button" tabIndex={0} onKeyDown={e => { if (e.key === 'Enter') onClick(); }}>
      <img className={styles.cover} src={track.coverUrl} alt="" />
      <div className={styles.info}>
        <div className={styles.title}>{track.title}</div>
        <div className={styles.artist}>{track.artist}</div>
      </div>
      {isPlaying && <Equalizer isPlaying />}
    </div>
  );
}
