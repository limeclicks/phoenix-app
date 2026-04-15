import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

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

const initialState = {
  id: 0,
  track: '',
  title: '',
  peakData: '',
  artist: '',
  currentTime: 0,
  duration: 0,
  seekTo:0,
  isPlaying: false,
  hide: false,
  history: [],
  isArtist: false
} as Player

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    changeTrack(state, action: PayloadAction<Player>) {
      state.id = action.payload.id
      state.track = action.payload.track
      state.title = action.payload.title
      state.peakData = action.payload.peakData
      state.artist = action.payload.artist
      state.item = action.payload.item
      state.history?.push(action.payload.item)
      state.isPlaying = true
    },
    playingStatus(state, action: PayloadAction<boolean>) {
      state.isPlaying = action.payload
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

export const { changeTrack, playingStatus, updateDuration, updateTime, updateSeekTo, hideStatus, setIsArtist } = playerSlice.actions
export default playerSlice.reducer