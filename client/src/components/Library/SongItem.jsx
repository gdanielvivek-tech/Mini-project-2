import { memo } from 'react';
import { usePlayerContext } from '../../context/PlayerContext.jsx';
import { IconHeart, IconHeartFilled } from '../../assets/icons/Icons.jsx';
import styles from './SongItem.module.css';

function SongItem({ track, isActive, onPlay }) {
  const { state, dispatch } = usePlayerContext();
  const isLiked = state.likedTrackIds.includes(track.id);

  const formatTime = (s) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${String(sec).padStart(2, '0')}`;
  };

  return (
    <div
      className={`${styles.item} ${isActive ? styles.itemActive : ''}`}
      onClick={onPlay}
      role="button"
      tabIndex={0}
      onKeyDown={e => { if (e.key === 'Enter') onPlay(); }}
    >
      <img className={styles.cover} src={track.coverUrl} alt={`${track.title} cover`} loading="lazy" />
      <div className={styles.info}>
        <div className={`${styles.title} ${isActive ? styles.titleActive : ''}`}>
          {track.title}
        </div>
        <div className={styles.artist}>{track.artist}</div>
      </div>
      <button
        className={`${styles.likeBtn} ${isLiked ? styles.likeBtnActive : ''}`}
        onClick={e => { e.stopPropagation(); dispatch({ type: 'TOGGLE_LIKE', trackId: track.id }); }}
        aria-label={isLiked ? 'Unlike' : 'Like'}
      >
        {isLiked ? <IconHeartFilled size={16} /> : <IconHeart size={16} />}
      </button>
      <span className={styles.duration}>{formatTime(track.duration)}</span>
    </div>
  );
}

export default memo(SongItem);
