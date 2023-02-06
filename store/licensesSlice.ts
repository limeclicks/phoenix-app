import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchAllLicenses } from './services/license'

export interface ILicense {
  _id: string,
  workingTitle?: string,
  processing: boolean,
  createdAt: string,
  multiple: boolean,
  pdf: string
  items: Array<{
    workingTitle?: string,
    licencingInfo: {
      id: string,
      name: string,
      price: number,
      pdf?: string 
    },
    trackInfo: {
      id: string,
      title: string,
      mp3Download?: string
      wavDownload?: string
    }
  }>,

}

export interface ILicenses {
  licenses: Array<ILicense>,
  loading: boolean,
  totalRecords: number,
  currentPage: number,
  limit: number,
}

const initialState = {
  licenses: [],
  loading: false,
  totalRecords: 0,
  currentPage: 1,
  limit: 25,
} as ILicenses

const storesSlice = createSlice({
	name: 'licenses',
	initialState,
	reducers: {
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAllLicenses.fulfilled, (state, action: PayloadAction<any>) => {
      state.licenses = action.payload.licenses
      state.totalRecords = action.payload.totalRecords
      state.loading = false
    });
  },
})

export const { setLoadingStatus } = storesSlice.actions
export default storesSlice.reducer