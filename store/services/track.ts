import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

import { isEmpty } from 'lodash'
import { ISearch } from '../searchSlice'

export const fetchTracks = createAsyncThunk(
  'apartments/fetchTracks',
  async (search: ISearch, thunkAPI) => {
    const query = isEmpty(search.query) ? '' : `&query=${JSON.stringify(search.query)}`
    const response = await baseAxios.get(`/tracks/?page=${search.page}&limit=${search.limit}${query}`)
    return response.data
  }
)