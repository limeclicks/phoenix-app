import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

export const createLicense = createAsyncThunk(
  'license/create',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.post(`/licenses`, payload)
    return response.data
  }
)