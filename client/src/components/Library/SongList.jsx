import { memo } from 'react';
import { usePlayerContext } from '../../context/PlayerContext.jsx';
import SongItem from './SongItem.jsx';
import styles from './SongList.module.css';

function SongList({ tracks, currentTrackIndex }) {
  const { dispatch } = usePlayerContext();

  return (
    <div className={styles.list}>
      {tracks.map(track => (
        <SongItem
          key={track.id}
          track={track}
          index={track.index}
          isActive={track.index === currentTrackIndex}
          onPlay={() => dispatch({ type: 'PLAY_TRACK', index: track.index })}
        />
      ))}
    </div>
  );
}

export default memo(SongList);
