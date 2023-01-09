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

export const update = createAsyncThunk(
  'playList/update',
  async (payload, thunkAPI) => {
    const response = await baseAxios.patch(`/playlists/${payload.id}`, { trackItems: payload.trackItems })
    return response
  }
)

export const show = createAsyncThunk(
  'playList/show',
  async (playlistId, thunkAPI) => {
    const response = await baseAxios.get(`/playlists/${playlistId}`)
    return response.data
  }
)

export const my = createAsyncThunk(
  'playList/my',
  async (thunkAPI) => {
    const response = await baseAxios.get(`/playlists/`)
    return response.data
  }
)

export const curated = createAsyncThunk(
  'playList/curated',
  async (query, thunkAPI) => {
    const response = await baseAxios.get(`/playlists/curated/music?${query}`)
    return response.data
  }
)

export const remove = createAsyncThunk(
  'playList/remove',
  async (playlistId, thunkAPI) => {
    const response = await baseAxios.delete(`/playlists/${playlistId}`)
    return response.data
  }
)