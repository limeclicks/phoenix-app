import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { create, getProfile, updateProfile } from "./services/profile";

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
  // loader: boolean;
  items: Array<any>;
  error: string | null;
  current: any;
  existing: any;
}

interface ProfileState {
  profiles: profile[];
  loading: boolean;
  items: [];
  error: string | null;
  current: profile | null;
  existing: profile | null;
}

const initialState: ProfileState = {
  profiles: [],
  loading: false,
  items: [],
  error: null,
  current: null,
  existing: null,
};

const profileSlice = createSlice({
  name: "profileSlice",
  initialState,
  reducers: {
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },

    // post profile
    updateCurrent(state, action: PayloadAction<profile>) {
      state.current = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(getProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // get profile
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
      })

      // Create profile
      .addCase(create.fulfilled, (state, action: PayloadAction<profile>) => {
        state.profiles.push(action.payload);
        state.loading = false;
      });

    // update profile
    // .addCase(
    //   updateProfile.fulfilled,
    //   (state, action: PayloadAction<profile[]>) => {
    //     if(state.current &&  (state.current._id === a))
    //   }
    // );
  },
});

export const { setLoadingStatus, updateCurrent } = profileSlice.actions;
export default profileSlice.reducer;
