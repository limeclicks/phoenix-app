import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { createDownload, removeDownload, updateDownload, fetchAllDownloads, bulkDownload } from './services/download'
import { findIndex } from 'lodash'
import { ITrack } from './tracksSlice'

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
  totalRecords: number,
  currentPage: number,
  limit: number,
  tracks: Array<IDTrack>,
  popup: boolean,
  track?: ITrack,
  fileType: string,
  downloadable: string,
  loading: boolean,
  licenseTrack?: number,
  workingTitle?: string,
  licenseTrackPopUp?: boolean,
}

const initialState = {
  downloads: [],
  totalRecords: 0,
  currentPage: 1,
  limit: 24,
  tracks: [],
  popup: false,
  fileType: '',
  downloadable: '',
  loading: false,
} as IDownloads

const downloadSlice = createSlice({
  name: 'download',
  initialState,
  reducers: {
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
    setPopupStatus(state, action: PayloadAction<boolean>) {
      state.popup = action.payload
    },
    setTrack(state, action: PayloadAction<ITrack>) {
      state.track = action.payload
    },
    setFileType(state, action: PayloadAction<string>) {
      state.fileType = action.payload
    },
    cleanStatus(state) {
      state.popup = false
      state.fileType = ''
      state.downloadable = ''
      state.loading = false
    },
    setLicenseTrack(state, action: PayloadAction<any>) {
      state.licenseTrack = action.payload.licenseTrack
      state.workingTitle = action.payload.workingTitle
    },
    setLicenseTrackPopUp(state, action: PayloadAction<boolean>) {
      state.licenseTrackPopUp = action.payload
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllDownloads.fulfilled, (state, action: PayloadAction<any>) => {
      state.downloads = action.payload.downloads
      state.tracks = action.payload.tracks
      state.totalRecords = action.payload.totalRecords
      state.loading = false
    });
    builder.addCase(createDownload.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false
      state.downloadable = action.payload[`${state.fileType}Link`]
    });
    builder.addCase(updateDownload.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false
    });
    builder.addCase(removeDownload.fulfilled, (state, action: PayloadAction<any>) => {
      const index = findIndex(state.downloads, (download) => { return download._id === action.payload._id })
      state.downloads.splice(index, 1)
    });
    builder.addCase(bulkDownload.fulfilled, (state, action: PayloadAction<any>) => { });
  },
})

export const { setLoadingStatus, setPopupStatus, setTrack, setFileType, cleanStatus, setLicenseTrack, setLicenseTrackPopUp, setCurrentPage } = downloadSlice.actions
export default downloadSlice.reducer