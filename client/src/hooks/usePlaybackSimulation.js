import { useEffect, useRef } from 'react';

export function usePlaybackSimulation(state, dispatch) {
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  });

  useEffect(() => {
    if (!state.isPlaying || state.currentTrackIndex === null || state.playlist.length === 0) return;

    const id = setInterval(() => {
      const s = stateRef.current;
      const duration = s.playlist[s.currentTrackIndex]?.duration || 0;
      if (s.currentTime + 1 >= duration) {
        if (s.repeat === 'one') {
          dispatch({ type: 'SEEK', time: 0 });
        } else {
          dispatch({ type: 'NEXT_TRACK' });
        }
      } else {
        dispatch({ type: 'TICK' });
      }
    }, 1000);

    return () => clearInterval(id);
  }, [state.isPlaying, state.currentTrackIndex, state.repeat, state.playlist.length, dispatch]);
}
