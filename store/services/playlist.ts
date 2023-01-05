import {
  createAsyncThunk,
} from '@reduxjs/toolkit'
import baseAxios from './baseAxios'
import { uploader } from './uploader'

export const updateThumbnail = createAsyncThunk(
  'playList/updateThumbnail',
  async (file, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('thumb', file)
    return upload
  }
)

export const updateBanner = createAsyncThunk(
  'playList/updateBanner',
  async (file, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('banner', file)
    return upload
  }
)

export const create = createAsyncThunk(
  'playList/create',
  async (payload, thunkAPI) => {
    const response = await baseAxios.post(`/playlists`, payload)
    return response
  }
)