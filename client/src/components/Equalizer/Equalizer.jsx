import styles from './Equalizer.module.css';

const BAR_COUNT = 6;
const DELAYS = ['0s', '0.15s', '0.3s', '0.1s', '0.25s', '0.05s'];

export default function Equalizer({ isPlaying }) {
  return (
    <div className={styles.equalizer}>
      {Array.from({ length: BAR_COUNT }, (_, i) => (
        <div
          key={i}
          className={`${styles.bar} ${isPlaying ? styles.barActive : styles.barPaused}`}
          style={isPlaying ? { animationDelay: DELAYS[i % DELAYS.length] } : undefined}
        />
      ))}
    </div>
  );
}
