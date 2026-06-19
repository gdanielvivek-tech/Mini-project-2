import { usePlayerContext } from '../../context/PlayerContext.jsx';
import { IconPlay, IconPause, IconHeart, IconHeartFilled, IconLibrary } from '../../assets/icons/Icons.jsx';
import styles from './HomeView.module.css';

export default function HomeView({ state }) {
  const { dispatch } = usePlayerContext();
  const track = state.playlist[state.currentTrackIndex];
  const isLiked = track ? state.likedTrackIds.includes(track.id) : false;

  if (!track) {
    return (
      <div className={styles.view}>
        <div className={styles.placeholder}>
          <div className={styles.placeholderIcon}><IconLibrary size={64} /></div>
          <p className={styles.placeholderText}>Select a song to play</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.view}>
      <img className={styles.artwork} src={track.coverUrl} alt={`${track.title} cover`} />
      <h1 className={styles.trackTitle}>{track.title}</h1>
      <p className={styles.artist}>{track.artist}</p>

      <button
        className={styles.playBtn}
        onClick={() => dispatch({ type: 'TOGGLE_PLAY' })}
        aria-label={state.isPlaying ? 'Pause' : 'Play'}
      >
        {state.isPlaying ? <IconPause size={28} /> : <IconPlay size={28} />}
      </button>

      <button
        className={`${styles.likeBtn} ${isLiked ? styles.likeBtnActive : ''}`}
        onClick={() => dispatch({ type: 'TOGGLE_LIKE', trackId: track.id })}
        aria-label={isLiked ? 'Unlike' : 'Like'}
      >
        {isLiked ? <IconHeartFilled size={24} /> : <IconHeart size={24} />}
      </button>
    </div>
  );
}
