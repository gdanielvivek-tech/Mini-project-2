import {
  IconShuffle,
  IconSkipPrevious,
  IconPlay,
  IconPause,
  IconSkipNext,
  IconRepeat,
  IconRepeatOne,
} from '../../assets/icons/Icons.jsx';
import styles from './PlayerControls.module.css';

export default function PlayerControls({ state, dispatch }) {
  return (
    <div className={styles.controls}>
      <button
        className={`${styles.controlBtn} ${state.shuffle ? styles.active : ''}`}
        onClick={() => dispatch({ type: 'TOGGLE_SHUFFLE' })}
        aria-label="Toggle shuffle"
      >
        <IconShuffle size={18} />
      </button>

      <button
        className={styles.controlBtn}
        onClick={() => dispatch({ type: 'PREV_TRACK' })}
        aria-label="Previous track"
      >
        <IconSkipPrevious size={18} />
      </button>

      <button
        className={styles.playBtn}
        onClick={() => dispatch({ type: 'TOGGLE_PLAY' })}
        aria-label={state.isPlaying ? 'Pause' : 'Play'}
      >
        {state.isPlaying ? <IconPause size={20} /> : <IconPlay size={20} />}
      </button>

      <button
        className={styles.controlBtn}
        onClick={() => dispatch({ type: 'NEXT_TRACK' })}
        aria-label="Next track"
      >
        <IconSkipNext size={18} />
      </button>

      <button
        className={`${styles.controlBtn} ${styles.repeatOne} ${state.repeat !== 'off' ? styles.active : ''}`}
        onClick={() => dispatch({ type: 'CYCLE_REPEAT' })}
        aria-label={`Repeat ${state.repeat}`}
      >
        {state.repeat === 'one' ? <IconRepeatOne size={18} /> : <IconRepeat size={18} />}
      </button>
    </div>
  );
}
