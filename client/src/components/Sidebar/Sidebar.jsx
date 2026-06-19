import { useState, useEffect } from 'react';
import { IconHome, IconLibrary, IconHeart, IconSun, IconMoon } from '../../assets/icons/Icons.jsx';
import styles from './Sidebar.module.css';

export default function Sidebar({ className, currentView, onNavigate, playlist, recentlyPlayed }) {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    localStorage.setItem('theme', next);
  };

  const recentTracks = recentlyPlayed
    .map(i => playlist[i])
    .filter(Boolean)
    .slice(0, 5);

  return (
    <aside className={`${styles.sidebar} ${className || ''}`}>
      <div className={styles.logo}>♪ Player</div>

      <div className={styles.section}>Browse</div>

      <button
        className={`${styles.navItem} ${currentView === 'home' ? styles.navItemActive : ''}`}
        onClick={() => onNavigate('home')}
      >
        <span className={styles.navIcon}><IconHome size={20} /></span>
        Home
      </button>

      <button
        className={`${styles.navItem} ${currentView === 'library' ? styles.navItemActive : ''}`}
        onClick={() => onNavigate('library')}
      >
        <span className={styles.navIcon}><IconLibrary size={20} /></span>
        Library
      </button>

      <button
        className={`${styles.navItem} ${currentView === 'favorites' ? styles.navItemActive : ''}`}
        onClick={() => onNavigate('favorites')}
      >
        <span className={styles.navIcon}><IconHeart size={20} /></span>
        Favorites
      </button>

      {recentTracks.length > 0 && (
        <>
          <div className={styles.section}>Recently Played</div>
          {recentTracks.map(track => (
            <button
              key={track.id}
              className={styles.recentItem}
              onClick={() => onNavigate('home')}
            >
              <img className={styles.recentCover} src={track.coverUrl} alt="" />
              <div className={styles.recentInfo}>
                <div className={styles.recentTitle}>{track.title}</div>
                <div className={styles.recentArtist}>{track.artist}</div>
              </div>
            </button>
          ))}
        </>
      )}

      <button className={styles.themeToggle} onClick={toggleTheme}>
        {theme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </button>
    </aside>
  );
}
