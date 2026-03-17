import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { PlaybackState } from '../components/AudioPlayer/types'

interface Player {
  id: number,
  track: string,
  title?: string,
  peakData?: string,
  artist?: string,
  currentTime?: number,
  duration?: number,
  seekTo?: number,
  isPlaying?: boolean,
  history?: Array<any>,
  hide?: boolean,
  item?: any,
  isArtist?: boolean
}

interface PlayerState {
  // Intent
  id: number;
  track: string;
  title: string;
  peakData: string;
  artist: string;
  item: any;
  wantToPlay: boolean;
  seekTo: number;

  // Status
  playbackState: PlaybackState;
  currentTime: number;
  duration: number;
  error: string | null;

  // Derived (backward compat)
  isPlaying: boolean;

  // Meta
  history: Array<any>;
  hide: boolean;
  isArtist: boolean;
}

function deriveIsPlaying(state: PlayerState): boolean {
  return state.wantToPlay && state.playbackState !== 'error' && state.playbackState !== 'idle';
}

const initialState: PlayerState = {
  id: 0,
  track: '',
  title: '',
  peakData: '',
  artist: '',
  item: null,
  wantToPlay: false,
  seekTo: 0,
  playbackState: 'idle',
  currentTime: 0,
  duration: 0,
  error: null,
  isPlaying: false,
  history: [],
  hide: false,
  isArtist: false,
}

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    changeTrack(state, action: PayloadAction<Player>) {
      state.id = action.payload.id
      state.track = action.payload.track
      state.title = action.payload.title ?? ''
      state.peakData = action.payload.peakData ?? ''
      state.artist = action.payload.artist ?? ''
      state.item = action.payload.item
      state.history?.push(action.payload.item)
      state.wantToPlay = true
      state.playbackState = 'loading'
      state.error = null
      state.isPlaying = deriveIsPlaying(state)
    },
    playingStatus(state, action: PayloadAction<boolean>) {
      state.wantToPlay = action.payload
      state.isPlaying = deriveIsPlaying(state)
    },
    setPlaybackState(state, action: PayloadAction<PlaybackState>) {
      state.playbackState = action.payload
      if (action.payload === 'error') {
        state.wantToPlay = false
      }
      state.isPlaying = deriveIsPlaying(state)
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload
    },
    clearSeek(state) {
      state.seekTo = 0
    },
    updateDuration(state, action: PayloadAction<number>) {
      state.duration = action.payload
    },
    updateTime(state, action: PayloadAction<number>) {
      state.currentTime = action.payload
    },
    updateSeekTo(state, action: PayloadAction<number>) {
      state.seekTo = action.payload
    },
    hideStatus(state, action: PayloadAction<boolean>) {
      state.hide = action.payload
    },
    setIsArtist(state, action: PayloadAction<boolean>) {
      state.isArtist = action.payload
    },
  },
})

export const {
  changeTrack,
  playingStatus,
  setPlaybackState,
  setError,
  clearSeek,
  updateDuration,
  updateTime,
  updateSeekTo,
  hideStatus,
  setIsArtist,
} = playerSlice.actions
export default playerSlice.reducer
