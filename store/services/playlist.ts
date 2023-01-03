import {
  createAsyncThunk,
} from '@reduxjs/toolkit'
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