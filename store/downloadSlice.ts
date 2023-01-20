import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { createDownload, removeDownload, updateDownload, fetchAllDownloads } from './services/download'

export interface IDTrack {
  _id: string,
  id: number,
  artist: string,
  title: string,
}

export interface IDownload {
  _id: string,
  title: string,
  track: number,
  downloadType: string,
  createdAt: string,
}

export interface IDownloads {
  downloads: Array<IDownload>,
  tracks: Array<IDTrack>,
  loading: Boolean
}

const initialState = {
  downloads: [],
  tracks: [],
  loading: false
} as IDownloads

const downloadSlice = createSlice({
	name: 'download',
	initialState,
	reducers: {
    setLoadingStatus(state, action: PayloadAction<Boolean>) {
      state.loading = action.payload
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllDownloads.fulfilled, (state, action: PayloadAction<any>) => {
      state.downloads = action.payload.downloads
      state.tracks = action.payload.tracks
      state.loading = false
    });
    builder.addCase(createDownload.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false
    });
    builder.addCase(updateDownload.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false
    });
    builder.addCase(removeDownload.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false
    });
  },
})

export const { setLoadingStatus } = downloadSlice.actions
export default downloadSlice.reducer