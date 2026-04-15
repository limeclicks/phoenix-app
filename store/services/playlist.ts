import {
  createAsyncThunk,
} from '@reduxjs/toolkit'
import { cloneDeep, filter } from 'lodash'
import baseAxios from './baseAxios'
import { uploader } from './uploader'

export const updateThumbnail = createAsyncThunk(
  'playList/updateThumbnail',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('thumb', file)
    return upload
  }
)

export const updateBanner = createAsyncThunk(
  'playList/updateBanner',
  async (file: any, thunkAPI) => {
    // @ts-ignore
    const upload = await uploader('banner', file)
    return upload
  }
)

export const create = createAsyncThunk(
  'playList/create',
  async (payload: any, thunkAPI) => {
    const createResponse = await baseAxios.post(`/playlists`, payload)
    const response = await baseAxios.get(`/playlists/`)
    return response.data
  }
)

export const update = createAsyncThunk(
  'playList/update',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.patch(`/playlists/${payload.id}`, payload)
    return response
  }
)

export const show = createAsyncThunk(
  'playList/show',
  async (params: { playlistId: string; page?: number; limit?: number } | string, thunkAPI) => {
    const playlistId = typeof params === 'string' ? params : params.playlistId
    const page = typeof params === 'string' ? 1 : (params.page || 1)
    const limit = typeof params === 'string' ? 100 : (params.limit || 100)
    const response = await baseAxios.get(`/playlists/${playlistId}?page=${page}&limit=${limit}`)
    let formatResponse = cloneDeep(response.data)
    formatResponse.trackItems = filter(formatResponse.trackItems, (track) => { return track.id })
    return formatResponse
  }
)

export const showExisting = createAsyncThunk(
  'playList/showExisting',
  async (playlistId: any, thunkAPI) => {
    const response = await baseAxios.get(`/playlists/${playlistId}`)
    let formatResponse = cloneDeep(response.data)
    formatResponse.trackItems = filter(formatResponse.trackItems, (track) => { return track.id })
    return formatResponse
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

export const copyOver = createAsyncThunk(
  'playList/copy',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.post(`/playlists/duplicate/${payload.id}`, { title: payload.title })
    return response.data
  }
)

export const exportPartner = createAsyncThunk(
  'playList/export',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.get(`/playlists/v1/published/${payload.id}?station=${payload.station}&destination=${payload.destination}`)
    return response.data
  }
)

export const addTracksToPlaylist = createAsyncThunk(
  'playList/addTracks',
  async (payload: { playlistId: string; trackIds: number[] }, thunkAPI) => {
    const response = await baseAxios.post(`/playlists/${payload.playlistId}/tracks`, {
      trackIds: payload.trackIds
    })
    return response.data
  }
)

export const removeTrackFromPlaylist = createAsyncThunk(
  'playList/removeTrack',
  async (payload: { playlistId: string; trackId: string }, thunkAPI) => {
    const response = await baseAxios.delete(`/playlists/${payload.playlistId}/tracks/${payload.trackId}`)
    return response.data
  }
)

export const bulkRemoveTracksFromPlaylist = createAsyncThunk(
  'playList/bulkRemoveTracks',
  async (payload: { playlistId: string; trackIds: string[] }, thunkAPI) => {
    const response = await baseAxios.delete(`/playlists/${payload.playlistId}/tracks/bulk`, {
      data: { trackIds: payload.trackIds }
    })
    return response.data
  }
)

export const reorderTracks = createAsyncThunk(
  'playList/reorderTracks',
  async (payload: { playlistId: string; trackItems: Array<{ item: number; order: number }> }, thunkAPI) => {
    const response = await baseAxios.patch(`/playlists/${payload.playlistId}/tracks/reorder`, {
      trackItems: payload.trackItems
    })
    return response.data
  }
)