import { IconVolume, IconVolumeMuted } from '../../assets/icons/Icons.jsx';
import styles from './VolumeControl.module.css';

export default function VolumeControl({ volume, dispatch }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.icon}>
        {volume === 0 ? <IconVolumeMuted size={16} /> : <IconVolume size={16} />}
      </span>
      <input
        className={styles.slider}
        type="range"
        min="0"
        max="100"
        value={volume}
        onChange={e => dispatch({ type: 'SET_VOLUME', volume: parseInt(e.target.value, 10) })}
        aria-label="Volume"
      />
    </div>
  );
}
