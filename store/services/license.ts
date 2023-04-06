import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

export const createLicense = createAsyncThunk(
  'licenses/create',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.post(`/licenses`, payload)
    return response.data
  }
)

export const fetchAllLicenses = createAsyncThunk(
  'licenses/all',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.get(`/licenses?page=${payload.page}&limit=${payload.limit}`)
    return response.data
  }
)

export const fetchLicense = createAsyncThunk(
  'licenses/show',
  async (id: any, thunkAPI) => {
    const response = await baseAxios.get(`/licenses/${id}`)
    return response.data
  }
)