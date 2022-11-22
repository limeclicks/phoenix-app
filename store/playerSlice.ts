import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface historyItem {
  track: string, 
  time: number
}

interface Player {
  id: number,
  track: string,
  currentTime: number,
  duration: number,
  history: Array<historyItem>
}

const initialState = {
  id: 2,
  track: '/file.mp3',
  currentTime: 0,
  duration: 0,
  history: []
} as Player

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    changeTrack(state, action: PayloadAction<string>) {
      state.track = action.payload
    },
    updateDuration(state, action: PayloadAction<number>) {
      state.duration = action.payload
    },
    updateTime(state, action: PayloadAction<number>) {
      state.currentTime = action.payload
    },
  },
})

export const { changeTrack, updateDuration, updateTime } = playerSlice.actions
export default playerSlice.reducer