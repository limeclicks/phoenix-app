import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

import { isEmpty } from 'lodash'

export const fetchMappings = createAsyncThunk(
  'search/fetchMappings',
  async (thunkAPI) => {
    const response = await baseAxios.get(`/mappings/`)
    return response.data
  }
)

export const fetchExtraMappings = createAsyncThunk(
  'search/fetchExtraMappings',
  async (search: String, thunkAPI) => {
    const query = isEmpty(search) ? '' : `?query=${JSON.stringify(search)}`
    const response = await baseAxios.get(`/mappings/${query}`)
    return response.data
  }
)