import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface Track {
  _id: string,
  id: number,
  title: string,
  album: string,
  catalogs: Array<string>,
  duration: number,
  featured: Boolean,
  genres: Array<string>,
  instruments: Array<string>,
  language: string,
  moods: Array<string>,
  performedBy: string,
  subGenres: Array<string>,
  subInstruments: Array<string>,
  themes: Array<string>,
  subThemes: Array<string>,
  vocals: Array<string>,
  opusFile: string,
  peakDataFile: string, 
  progress: 0
}

interface Tracks {
  tracks: Array<Track>,
  totalRecords: number,
  totalPages: number,
  currentPage: number,
  isLoading: Boolean
}

const initialState = {
  tracks: [],
  totalRecords: 0,
  totalPages: 0,
  currentPage: 0,
  isLoading: false
} as Tracks

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    setLoadingStatus(state, action: PayloadAction<Boolean>) {
      state.isLoading = action.payload
    },
  },
})

export const { setLoadingStatus } = playerSlice.actions
export default playerSlice.reducer