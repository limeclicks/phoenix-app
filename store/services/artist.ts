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

export const addCollaborator = createAsyncThunk(
  'auth/addCollaborator',
  async (user, thunkAPI) => {
    console.log("addCollaborator body:::::", user);
    const response = await baseAxios.post('/register', user)
    return response.data;
  }
)

export const getCollaborators = createAsyncThunk(
  'artist/getCollaborators',
  async (user, thunkAPI) => {
    const response = await baseAxios.get('/users/collaborators');

    return response.data;
  }
)

export const getPublishers = createAsyncThunk(
  'artist/getPublishers',
  async (user, thunkAPI) => {
    const response = await baseAxios.get('/users/publishers');

    return response.data;
  }
)

export const updateCollaborator = createAsyncThunk(
  'user/updateCollaborator',
  async (input: any, thunkAPI) => {
    const response = await baseAxios.patch(`/users/${input.id}`, input.body)
    thunkAPI.dispatch(getPublishers());
    thunkAPI.dispatch(getCollaborators());
    return response.data
  }
)

export const deleteCollaborator = createAsyncThunk(
  'user/deleteCollaborator',
  async (id: any, thunkAPI) => {
    const response = await baseAxios.delete(`/users/${id}`)
    thunkAPI.dispatch(getPublishers());
    thunkAPI.dispatch(getCollaborators());
    return response.data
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