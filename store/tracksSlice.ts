import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import {
  fetchTracks,
  fetchTrack,
  fetchAlbumTrack,
  saveTrackAsync
} from "./services/track";

export type SaveTrackPayload = {
  title: string;
  wavFile: string;
  albumId: string;
  draft?: boolean;
};

export type updateTrackPayload = {
  id: number;
  payload: {
    draft?: boolean;
  };
};

export interface ITrack {
  _id: string;
  id: number;
  parentID: number;
  title: string;
  album: string;
  catalogs: Array<string>;
  duration: number;
  featured: boolean;
  genres: Array<string>;
  instruments: Array<string>;
  language: string;
  moods: Array<string>;
  artist: string;
  performedBy: string;
  subGenres: Array<string>;
  subInstruments: Array<string>;
  themes: Array<string>;
  subThemes: Array<string>;
  vocals: Array<string>;
  opusFile: string;
  peakDataFile: string;
  mp3File?: string;
  wavFile?: string;
  progress: 0;
  isSFX?: boolean;
  musicalKey?: string;
  processed?: string;
  processingError?: string;
  draft?: Boolean;
  status?: string;
  collections?: Array<string>;
  published?: boolean;
  classified?: boolean;
}

export interface ICount {
  _id: string;
  count: number;
}

interface Tracks {
  tracks: Array<ITrack>;
  childTracks: Array<ITrack>;
  totalRecords: number;
  tracksRecords: number;
  totalPages: number;
  currentPage: number;
  limit: number;
  loading: boolean;
  order: Array<string>;
  track?: any;
  childTrack?: any;
}

const initialState = {
  tracks: [],
  childTracks: [],
  totalRecords: 0,
  tracksRecords: 0,
  totalPages: 0,
  currentPage: 1,
  limit: 50,
  loading: false,
  order: []
} as Tracks;

const playerSlice = createSlice({
  name: "track",
  initialState,
  reducers: {
    setLoadStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchTracks.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchTracks.fulfilled, (state, action) => {
      state.tracks = action.payload.tracks;
      state.childTracks = action.payload.childTracks;
      state.totalRecords = action.payload.totalRecords;
      state.tracksRecords = action.payload.tracksRecords;
      state.totalPages = Math.ceil(action.payload.totalRecords / state.limit);
      state.order = action.payload.order;
      state.loading = false;
    });
    builder.addCase(fetchTracks.rejected, (state, action) => {
      console.error('fetchTracks failed:', action.error);
      state.loading = false;
    });
    builder.addCase(fetchTrack.fulfilled, (state, action) => {
      state.track = action.payload.track;
      state.childTrack = action.payload.childTracks;
      state.loading = false;
    });
    builder.addCase(fetchAlbumTrack.fulfilled, (state, action) => {
      state.tracks = action.payload;
      state.loading = false;
    });
    builder.addCase(
      saveTrackAsync.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.tracks = [...state.tracks, action.payload];
      }
    );
  }
});

export const { setLoadStatus } = playerSlice.actions;
export default playerSlice.reducer;
