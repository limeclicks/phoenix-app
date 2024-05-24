import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import {
  fetchAllLicenses,
  fetchLicense,
  createLicense,
} from "./services/license";

export interface ILTrack {
  _id: string;
  id: number;
  title: string;
  artist: string;
  mp3File?: string;
  downloadMp3?: string;
  wavFile?: string;
  downloadWav?: string;
}

export interface ILicense {
  _id: string;
  workingTitle?: string;
  processing: boolean;
  createdAt: string;
  multiple: boolean;
  pdf: string;
  items: Array<{
    workingTitle?: string;
    licencingInfo: {
      id: string;
      name: string;
      price: number;
      pdf?: string;
    };
    trackInfo: {
      id: string;
      title: string;
    };
  }>;
}

export interface ILicenses {
  licenses: Array<ILicense>;
  license?: Array<ILTrack>;
  loading: boolean;
  totalRecords: number;
  currentPage: number;
  limit: number;
  downloadLicense?: ILicense;
  query?: any
}

const initialState = {
  licenses: [],
  license: [],
  loading: false,
  totalRecords: 0,
  currentPage: 0,
  limit: 25,
} as ILicenses;

const storesSlice = createSlice({
  name: "licenses",
  initialState,
  reducers: {
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setCurrentPage(state, action: PayloadAction<number>) {
      state.currentPage = action.payload;
    },
    setQuery(state, action: PayloadAction<any>) {
      state.query = action.payload;
    },
    emptyLicense(state) {
      state.license = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      fetchAllLicenses.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.licenses = action.payload.licenses;
        state.totalRecords = action.payload.totalRecords;
        state.loading = false;
      }
    );
    builder.addCase(
      fetchLicense.fulfilled,
      (state, action: PayloadAction<Array<ILTrack>>) => {
        state.license = action.payload;
      }
    );
    builder.addCase(
      createLicense.fulfilled,
      (state, action: PayloadAction<ILicense>) => {
        state.downloadLicense = action.payload;
        state.loading = false;
      }
    );
  },
});

export const { setLoadingStatus, emptyLicense, setCurrentPage, setQuery } = storesSlice.actions;
export default storesSlice.reducer;
