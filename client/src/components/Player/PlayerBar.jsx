import { usePlayerContext } from '../../context/PlayerContext.jsx';
import { usePlaybackSimulation } from '../../hooks/usePlaybackSimulation.js';
import NowPlayingMini from './NowPlayingMini.jsx';
import PlayerControls from './PlayerControls.jsx';
import ProgressBar from './ProgressBar.jsx';
import VolumeControl from './VolumeControl.jsx';
import styles from './PlayerBar.module.css';

export default function PlayerBar({ onNavigate }) {
  const { state, dispatch } = usePlayerContext();
  usePlaybackSimulation(state, dispatch);

  const track = state.playlist[state.currentTrackIndex];

  return (
    <div className={styles.bar}>
      <div className={styles.nowPlaying}>
        <NowPlayingMini track={track} isPlaying={state.isPlaying} onClick={() => onNavigate('home')} />
      </div>
      <div className={styles.controls}>
        <PlayerControls state={state} dispatch={dispatch} />
      </div>
      <div className={styles.volume}>
        <VolumeControl volume={state.volume} dispatch={dispatch} />
      </div>
      <div className={styles.progress}>
        <ProgressBar state={state} dispatch={dispatch} />
      </div>
    </div>
  );
}
