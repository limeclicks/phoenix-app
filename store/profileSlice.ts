import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { getProfile } from "./services/profile";

export interface profile {
  _id: string;
  artistName: string;
  email: string;
  country: string;
  soundsLike: string;
  profileImage: string;
  bannerImage: string;
  additionalImages: Array<any>;
  genre: Array<any>;
  bio: string;
  keyFacts: string;
  loading: boolean;
  loader: boolean;
  error: string | null;
}

interface ProfileState {
  profiles: profile[];
  loading: boolean;
  error: string | null;
}

const initialState: ProfileState = {
  profiles: [],
  loading: false,
  error: null,
};

const profileSlice = createSlice({
  name: "profileSlice",
  initialState,
  reducers: {
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getProfile.fulfilled,
        (state, action: PayloadAction<profile[]>) => {
          state.profiles = action.payload;
          state.loading = false;
          state.error = null;
        }
      )
      .addCase(getProfile.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch profile";
      });
  },
});

export const { setLoadingStatus } = profileSlice.actions;
export default profileSlice.reducer;
