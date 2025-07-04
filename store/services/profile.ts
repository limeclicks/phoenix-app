import { createAsyncThunk } from "@reduxjs/toolkit";
import baseAxios from "./baseAxios";
import { Profile } from "../profileSlice";
import { uploader } from "./uploader";

//  get profile
// export const getProfile = createAsyncThunk<Profile[]>(
//   "profile/get",
//   async (_, thunkAPI) => {
//     try {
//       const response = await baseAxios.get(`/profiles`);
//       console.log("testing data", response.data);
//       return response.data; // assuming this returns a single profile
//     } catch (error: any) {
//       return thunkAPI.rejectWithValue(error.response?.data || error.message);
//     }
//   }
// );

export const getProfile = createAsyncThunk<
  {
    data: Profile[];
    page: number;
    limit: number;
    total: number;
  },
  void
>("profile/getProfile", async (_, thunkAPI) => {
  const response = await baseAxios.get("/profiles");
  return response.data; // Make sure this is { data, page, limit, total }
});

// create profile
export const create = createAsyncThunk<Profile, Partial<Profile>>(
  "profile/create",
  async (payload, thunkAPI) => {
    const response = await baseAxios.post(`/profiles/`, payload);
    return response.data;
  }
);

// update profile
export const updateProfile = createAsyncThunk(
  "profile/update",
  async ({ id, data }: { id: any; data: any }, thunkAPI) => {
    const response = await baseAxios.patch(`/profiles/${id}`, data);
    console.log("profile update in service", response.data);
    return response.data;
  }
);

// get profile by id
export const existingProfile = createAsyncThunk(
  "profile/existingProfile",
  async (profileId: any, thunkAPI) => {
    const response = await baseAxios.get(`/profiles/${profileId}`);
    console.log("get data by id", response.data);

    return response.data;
  }
);

// below 3 services come from artist service file
export const uploadBannerImage = createAsyncThunk(
  "profile/uploadBannerImage",
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader("bannerImage", file, "profile");
    console.log("testing upload banner", upload);

    return upload;
  }
);

export const uploadProfileImage = createAsyncThunk(
  "profile/uploadProfileImage",
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader("profileImage", file, "profile");
    console.log("testing upload profile", upload);

    return upload;
  }
);

export const uploadAdditionalImages = createAsyncThunk(
  "profile/uploadAdditionalImages",
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader("additionalImages", file, "profile");
    console.log("testing upload additional", upload);

    return upload;
  }
);
