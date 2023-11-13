import { createAsyncThunk } from "@reduxjs/toolkit";
import baseAxios from "./baseAxios";
import { uploader } from "./uploader";

export const updateAgreementStatus = createAsyncThunk(
  'artist/updateAgreementStatus',
  async (artist: { status: string, onSuccess: () => {} }, thunkAPI) => {
    const { onSuccess } = artist;
    const response = await baseAxios.patch('/users/artist/agreement', {
      status: artist.status
    });
    if(response) {
      onSuccess()
    }
  return response.data;
  }
)

export const uploadBannerImage = createAsyncThunk(
  'artist/uploadBannerImage',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('bannerImage', file, 'artist')
    return upload
  }
)

export const uploadProfileImage = createAsyncThunk(
  'artist/uploadProfileImage',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('profileImage', file, 'artist')
    return upload
  }
)

export const uploadAdditionalImages = createAsyncThunk(
  'artist/uploadAdditionalImages',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('additionalImages', file, 'artist')
    return upload
  }
)