import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

import { isEmpty } from 'lodash'

export interface ISearch {
  q: any,
  limit?: number,
  page?: number
}

export const fetchTracks = createAsyncThunk(
  'apartments/fetchTracks',
  async (search: ISearch, thunkAPI) => {
    const query = isEmpty(search) ? '' : `?q=${JSON.stringify(search.q)}`
    const response = await baseAxios.get(`/tracks/?page=1&limit=20&${query}`)
    debugger
    return response
  }
)