import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchTracks } from './services/track'
import { sortBy } from 'lodash'

export interface ITrack {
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

export interface ICount {
  _id: string,
  count: number
}

interface Tracks {
  tracks: Array<ITrack>,
  totalRecords: number,
  totalPages: number,
  currentPage: number,
  limit: number,
  loading: Boolean,
  genresCount: Array<ICount>,
  vocalsCount: Array<ICount>,
  themesCount: Array<ICount>,
  moodsCount: Array<ICount>,
  instrumentsCount: Array<ICount>

}

const initialState = {
  tracks: [],
  totalRecords: 0,
  totalPages: 0,
  currentPage: 1,
  limit: 25,
  loading: false,
  genresCount: [],
  vocalsCount: [],
  themesCount: [],
  moodsCount: [],
  instrumentsCount: []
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
      state.tracks = action.payload.tracks
      state.totalRecords = action.payload.totalRecords
      state.totalPages = Math.ceil(action.payload.totalRecords/26)
      state.loading = false;
      state.genresCount = sortBy(action.payload.genresCount, genre => genre['_id'] ) 
      state.vocalsCount = action.payload.vocalsCount
      state.themesCount = action.payload.themesCount
      state.moodsCount = action.payload.moodsCount
      state.instrumentsCount = action.payload.instrumentsCount
    });
  },
})

export const { setLoadingStatus } = playerSlice.actions
export default playerSlice.reducer