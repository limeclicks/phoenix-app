import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

import { isEmpty } from 'lodash'

export const fetchMappings = createAsyncThunk(
  'search/fetchMappings',
  async (search: Object, thunkAPI) => {
    const query = isEmpty(search) ? '' : `?query=${JSON.stringify(search)}`
    const response = await baseAxios.get(`/mappings/${query}`)
    return response.data
  }
)