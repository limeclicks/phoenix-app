import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import {
  updateThumbnail,
  updateBanner,
  create,
  show,
  my,
  curated,
  update,
  remove,
  showExisting,
  addTracksToPlaylist,
  removeTrackFromPlaylist,
  bulkRemoveTracksFromPlaylist,
} from "./services/playlist";

export interface IPlayList {
  drawer: boolean;
  editDrawer: boolean;
  loading: boolean;
  loader: boolean;
  thumbnail: string;
  banner: string;
  items: Array<any>;
  current: any;
  existing: any;
  playlists: Array<any>;
  existingPlaylists: Array<any>;
  removed: boolean;
  canEdit: boolean;
  downloadPopup: boolean;
  copyPopup: boolean;
  childTracks?: Array<any>;
  partnerDestination?: string;
  partnerStation?: string;
  pagination: {
    page: number;
    limit: number;
    totalTracks: number;
    totalPages: number;
  };
}

const initialState = {
  drawer: false,
  editDrawer: false,
  loading: false,
  loader: false,
  thumbnail: "",
  banner: "",
  items: [],
  current: null,
  existing: null,
  playlists: [],
  existingPlaylists: [],
  removed: false,
  canEdit: false,
  downloadPopup: false,
  copyPopup: false,
  pagination: {
    page: 1,
    limit: 100,
    totalTracks: 0,
    totalPages: 0,
  },
} as IPlayList;

const playListSlice = createSlice({
  name: "playList",
  initialState,
  reducers: {
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setLoaderStatus(state, action: PayloadAction<boolean>) {
      state.loader = action.payload;
    },
    updateItems(state, action: PayloadAction<any>) {
      state.items = action.payload;
    },
    updateCurrent(state, action: PayloadAction<any>) {
      state.current = action.payload;
    },
    setDrawerStatus(state, action: PayloadAction<boolean>) {
      state.drawer = action.payload;
    },
    setEditDrawerStatus(state, action: PayloadAction<boolean>) {
      state.editDrawer = action.payload;
    },
    setRemovedStatus(state, action: PayloadAction<boolean>) {
      state.removed = action.payload;
    },
    setCanEdit(state, action: PayloadAction<boolean>) {
      state.canEdit = action.payload;
    },
    setDownloadPopup(state, action: PayloadAction<boolean>) {
      state.downloadPopup = action.payload;
    },
    setCopyPopup(state, action: PayloadAction<boolean>) {
      state.copyPopup = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      updateThumbnail.fulfilled,
      (state, action: PayloadAction<string>) => {
        state.thumbnail = action.payload;
      }
    );
    builder.addCase(
      updateBanner.fulfilled,
      (state, action: PayloadAction<string>) => {
        state.banner = action.payload;
      }
    );
    builder.addCase(create.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.drawer = false;
      state.items = [];
      state.banner = "";
      state.thumbnail = "";
      state.existingPlaylists = action.payload;
    });
    builder.addCase(show.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.current = action.payload;
      if (action.payload.pagination) {
        state.pagination = action.payload.pagination;
      }
    });
    builder.addCase(
      showExisting.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.existing = action.payload;
      }
    );
    builder.addCase(my.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.playlists = action.payload;
      state.existingPlaylists = action.payload;
    });
    builder.addCase(curated.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.playlists = action.payload;
    });
    builder.addCase(update.fulfilled, (state, action: PayloadAction<any>) => {
      if (state.current && (state.current._id === action.payload.data._id)) {
        if (state.current.title !== action.payload.data.title) {
          state.playlists = [];
        }
        state.current.title = action.payload.data.title;
        state.current.banner = action.payload.data.banner;
        state.current.thumbnail = action.payload.data.thumbnail;
        if (state.current && action.payload.data.trackItems) {
          state.current.trackItems = action.payload.data.trackItems;
        }
        if (state.existing && action.payload.data.trackItems) {
          state.existing.trackItems = action.payload.data.trackItems;
        }
      } else {
        state.playlists = [];
        state.existing = null;
      }

      state.loading = false;
      state.drawer = false;
      state.editDrawer = false;
      state.items = [];

    });
    builder.addCase(remove.fulfilled, (state, action: PayloadAction<any>) => {
      state.current = null;
      state.loading = false;
      state.removed = true;
    });
    builder.addCase(addTracksToPlaylist.fulfilled, (state, action) => {
      state.loading = false;
      // Optionally update the current playlist if it matches
      if (state.current && action.meta.arg.playlistId === state.current._id) {
        // Refresh the playlist to get updated trackItems
        state.current = { ...state.current, trackItems: action.payload.trackItems || state.current.trackItems };
      }
    });
    builder.addCase(removeTrackFromPlaylist.fulfilled, (state, action) => {
      state.loading = false;
      // Remove the track from current playlist if it matches
      if (state.current && action.meta.arg.playlistId === state.current._id) {
        const trackIdToRemove = action.meta.arg.trackId;
        state.current.trackItems = state.current.trackItems.filter((track: any) => track.id != trackIdToRemove);
      }
    });
    builder.addCase(bulkRemoveTracksFromPlaylist.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(bulkRemoveTracksFromPlaylist.fulfilled, (state, action) => {
      state.loading = false;
      state.items = [];
      state.drawer = false;
      if (state.current && action.meta.arg.playlistId === state.current._id) {
        const removedIds = new Set(action.meta.arg.trackIds.map(String));
        state.current.trackItems = state.current.trackItems.filter(
          (track: any) => !removedIds.has(String(track.id))
        );
      }
    });
    builder.addCase(bulkRemoveTracksFromPlaylist.rejected, (state) => {
      state.loading = false;
    });
  },
});

export const {
  setLoadingStatus,
  setLoaderStatus,
  updateItems,
  setDrawerStatus,
  updateCurrent,
  setEditDrawerStatus,
  setRemovedStatus,
  setCanEdit,
  setDownloadPopup,
  setCopyPopup
} = playListSlice.actions;
export default playListSlice.reducer;
