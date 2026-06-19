import { useState } from 'react';
import { usePlayerContext } from '../../context/PlayerContext.jsx';
import Sidebar from '../Sidebar/Sidebar.jsx';
import MainContent from './MainContent.jsx';
import PlayerBar from '../Player/PlayerBar.jsx';
import styles from './Layout.module.css';

export default function Layout() {
  const [currentView, setCurrentView] = useState('home');
  const { state } = usePlayerContext();

  return (
    <div className={styles.layout}>
      <Sidebar
        className={styles.sidebar}
        currentView={currentView}
        onNavigate={setCurrentView}
        playlist={state.playlist}
        recentlyPlayed={state.recentlyPlayed}
      />
      <div className={styles.main}>
        <MainContent currentView={currentView} state={state} />
      </div>
      <div className={styles.playerBar}>
        <PlayerBar onNavigate={setCurrentView} />
      </div>
    </div>
  );
}
