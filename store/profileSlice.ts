import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {
  create,
  existingProfile,
  getProfile,
  updateProfile,
  uploadAdditionalImages,
  uploadBannerImage,
  uploadProfileImage,
} from "./services/profile";

// types.ts
export interface Profile {
  _id: string;
  artistName: string;
  email: string;
  countryContact: string;
  soundsLike: string;
  profileImage: string;
  bannerImage: string;
  additionalImages: string[];
  genre: string[];
  bio: string;
  keyFacts: string;

  tiktokLink: string;
  twitterLink: string;
  facebookLink: string;
  instagramLink: string;
  websiteLink: string;
  address: string;
  state: string;
  postalCode: string;
  phone: string;
  city: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
}
interface ProfileState {
  profiles: Profile[];
  pagination: Pagination;
  loading: boolean;
  items: any[];
  error: string | null;
  current: Profile | null;
  existing: Profile | null;
}

const initialState: ProfileState = {
  profiles: [],
  pagination: { page: 1, limit: 40, total: 0 },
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
    updateCurrent(state, action: PayloadAction<Profile>) {
      state.current = action.payload;
    },

    // update profile
    updateProfiles(state, action) {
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
      // .addCase(
      //   getProfile.fulfilled,
      //   (state, action: PayloadAction<Profile[]>) => {
      //     state.profiles = action.payload;
      //     state.loading = false;
      //     state.error = null;
      //   }
      // )

      .addCase(
        getProfile.fulfilled,
        (
          state,
          action: PayloadAction<{
            data: Profile[];
            page: number;
            limit: number;
            total: number;
          }>
        ) => {
          state.profiles = action.payload.data;
          state.pagination = {
            page: action.payload.page,
            limit: action.payload.limit,
            total: action.payload.total,
          };
          state.loading = false;
          state.error = null;
        }
      )
      .addCase(getProfile.rejected, (state, action: any) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch profile";
      })

      // Create profile
      .addCase(create.fulfilled, (state, action: PayloadAction<Profile>) => {
        state.profiles.push(action.payload);
        state.current = action.payload; // ✅ Add this line save created profile in current
        state.loading = false;
      })

      // upload banner image
      .addCase(
        uploadBannerImage.fulfilled,
        (state, action: PayloadAction<string>) => {
          if (state.current) {
            state.current.bannerImage = action.payload;
          }
        }
      )

      // upload profile image
      .addCase(
        uploadProfileImage.fulfilled,
        (state, action: PayloadAction<string>) => {
          if (state.current) {
            state.current.profileImage = action.payload;
          }
        }
      )

      // upload additional images
      .addCase(
        uploadAdditionalImages.fulfilled,
        (state, action: PayloadAction<string>) => {
          if (state.current) {
            state.current.additionalImages.push(action.payload);
          }
        }
      )

      // update profile

      .addCase(updateProfile.fulfilled, (state, action: PayloadAction<any>) => {
        state.loading = false;
        if (action.payload) {
          const updatedList = state.profiles.map((profile) => {
            return profile._id === action.payload._id
              ? action.payload
              : profile;
          });
          state.profiles = updatedList;

          // Update current if it's the one being modified
          if (state.current?._id === action.payload._id) {
            state.current = action.payload;
          }
        }
      })

      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
      })

      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Update failed";
      })

      // get profile by id
      .addCase(
        existingProfile.fulfilled,
        (state, action: PayloadAction<any>) => {
          state.loading = false;
          state.current = action.payload;
        }
      );
  },
});

export const { setLoadingStatus, updateCurrent, updateProfiles } =
  profileSlice.actions;
export default profileSlice.reducer;
