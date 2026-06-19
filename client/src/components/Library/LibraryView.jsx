import { useState } from 'react';
import { usePlayerContext } from '../../context/PlayerContext.jsx';
import SongList from './SongList.jsx';
import { IconSearch, IconLibrary } from '../../assets/icons/Icons.jsx';
import styles from './LibraryView.module.css';

export default function LibraryView({ filter }) {
  const [searchQuery, setSearchQuery] = useState('');
  const { state } = usePlayerContext();

  let indexed = state.playlist.map((track, i) => ({ ...track, index: i }));

  if (filter === 'favorites') {
    indexed = indexed.filter(t => state.likedTrackIds.includes(t.id));
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    indexed = indexed.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.artist.toLowerCase().includes(q)
    );
  }

  return (
    <div className={styles.view}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          {filter === 'favorites' ? 'Favorites' : 'Library'}
        </h1>
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}><IconSearch size={16} /></span>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search songs or artists"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className={styles.clearBtn} onClick={() => setSearchQuery('')}>
              &times;
            </button>
          )}
        </div>
      </div>

      {indexed.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <IconLibrary size={48} />
          </div>
          <p className={styles.emptyTitle}>
            {searchQuery ? 'No results found' : filter === 'favorites' ? 'No favorites yet' : 'No songs available'}
          </p>
          <p className={styles.emptyDesc}>
            {searchQuery
              ? `Nothing matches "${searchQuery}"`
              : 'Songs added to your library will appear here'}
          </p>
        </div>
      ) : (
        <SongList tracks={indexed} currentTrackIndex={state.currentTrackIndex} />
      )}
    </div>
  );
}
