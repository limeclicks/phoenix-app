import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface historyItem {
  track: string, 
  time: number
}

interface Player {
  track: string,
  currentTime: number,
  history: Array<historyItem>
}

const initialState = {
  track: '',
  currentTime: 0,
  history: []
} as Player

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    changeTrack(state, action: PayloadAction<string>) {
      state.track = action.payload
    },
    updateTime(state, action: PayloadAction<number>) {
      state.currentTime = action.payload
    },
  },
})

export const { changeTrack, updateTime } = playerSlice.actions
export default playerSlice.reducer