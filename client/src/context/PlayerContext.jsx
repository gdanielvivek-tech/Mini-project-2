import { createContext, useContext, useReducer, useEffect, useState } from 'react';

const PlayerContext = createContext(null);

function playerReducer(state, action) {
  switch (action.type) {
    case 'PLAY_TRACK': {
      const recent = state.recentlyPlayed.filter(id => id !== action.index);
      recent.unshift(action.index);
      return {
        ...state,
        currentTrackIndex: action.index,
        currentTime: 0,
        isPlaying: true,
        recentlyPlayed: recent.slice(0, 5),
      };
    }
    case 'TOGGLE_PLAY': {
      return { ...state, isPlaying: !state.isPlaying };
    }
    case 'NEXT_TRACK': {
      const { playlist, currentTrackIndex, shuffle, repeat } = state;
      if (shuffle) {
        let nextIndex;
        do {
          nextIndex = Math.floor(Math.random() * playlist.length);
        } while (nextIndex === currentTrackIndex && playlist.length > 1);
        return { ...state, currentTrackIndex: nextIndex, currentTime: 0, isPlaying: true };
      }
      const next = currentTrackIndex + 1;
      if (next >= playlist.length) {
        if (repeat === 'all') {
          return { ...state, currentTrackIndex: 0, currentTime: 0, isPlaying: true };
        }
        return { ...state, isPlaying: false };
      }
      return { ...state, currentTrackIndex: next, currentTime: 0, isPlaying: true };
    }
    case 'PREV_TRACK': {
      const { playlist, currentTrackIndex } = state;
      if (currentTrackIndex > 0) {
        return { ...state, currentTrackIndex: currentTrackIndex - 1, currentTime: 0, isPlaying: true };
      }
      return { ...state, currentTrackIndex: playlist.length - 1, currentTime: 0, isPlaying: true };
    }
    case 'SEEK': {
      const duration = state.playlist[state.currentTrackIndex]?.duration || 0;
      return { ...state, currentTime: Math.max(0, Math.min(action.time, duration)) };
    }
    case 'SET_VOLUME': {
      return { ...state, volume: Math.max(0, Math.min(100, action.volume)) };
    }
    case 'TOGGLE_SHUFFLE': {
      return { ...state, shuffle: !state.shuffle };
    }
    case 'CYCLE_REPEAT': {
      const modes = ['off', 'all', 'one'];
      const nextMode = modes[(modes.indexOf(state.repeat) + 1) % modes.length];
      return { ...state, repeat: nextMode };
    }
    case 'TOGGLE_LIKE': {
      const set = new Set(state.likedTrackIds);
      if (set.has(action.trackId)) {
        set.delete(action.trackId);
      } else {
        set.add(action.trackId);
      }
      return { ...state, likedTrackIds: [...set] };
    }
    case 'TICK': {
      const duration = state.playlist[state.currentTrackIndex]?.duration || 0;
      const newTime = state.currentTime + 1;
      if (newTime >= duration) {
        if (state.repeat === 'one') {
          return { ...state, currentTime: 0 };
        }
        return playerReducer(state, { type: 'NEXT_TRACK' });
      }
      return { ...state, currentTime: newTime };
    }
    case 'SET_PLAYLIST': {
      return { ...state, playlist: action.songs };
    }
    default:
      return state;
  }
}

const initialState = {
  playlist: [],
  currentTrackIndex: 0,
  isPlaying: false,
  currentTime: 0,
  volume: 70,
  shuffle: false,
  repeat: 'off',
  likedTrackIds: [],
  recentlyPlayed: [0],
};

export function PlayerContextProvider({ children }) {
  const [state, dispatch] = useReducer(playerReducer, initialState);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/songs')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch songs');
        return res.json();
      })
      .then(data => {
        const mapped = data.map(song => ({ ...song, id: song._id }));
        dispatch({ type: 'SET_PLAYLIST', songs: mapped });
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <PlayerContext.Provider value={{ state, dispatch, loading, error }}>
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayerContext() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error('usePlayerContext must be used within PlayerContextProvider');
  return ctx;
}
