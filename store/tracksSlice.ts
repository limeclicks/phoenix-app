import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchTracks } from './services/track'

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
  loading: Boolean
}

const initialState = {
  tracks: [],
  totalRecords: 0,
  totalPages: 0,
  currentPage: 0,
  loading: false
} as Tracks

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    setLoadingStatus(state, action: PayloadAction<Boolean>) {
      state.loading = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTracks.fulfilled, (state, action) => {
      debugger
      state.tracks = action.payload.tracks;
      state.loading = false;
    });
  },
})

export const { setLoadingStatus } = playerSlice.actions
export default playerSlice.reducer