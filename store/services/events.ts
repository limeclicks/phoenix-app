import baseAxios from './baseAxios';
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

export const recordEvent = createAsyncThunk(
  'record/event',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.post(`/events/${payload.type}`, payload.body)
    return response.data
  }
)


