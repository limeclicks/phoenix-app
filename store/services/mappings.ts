import baseAxios from './baseAxios'
import { sortBy } from 'lodash';
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

import { isEmpty } from 'lodash'

export const fetchMappings = createAsyncThunk(
  'mappings/fetchMappings',
  async (thunkAPI) => {
    const response = await baseAxios.get(`/mappings/`)
    return sortBy( response.data, (mapping) =>{ 
      return mapping.key
    } ) 
  }
)

export const fetchExtraMappings = createAsyncThunk(
  'mappings/fetchExtraMappings',
  async (search: String, thunkAPI) => {    
    const query = isEmpty(search) ? '' : `?query=${search}`
    const response = await baseAxios.get(`/mappings/${query}`)
    return response.data
  }
)

export const fetchPlaylistMappings = createAsyncThunk(
  'mappings/playlists',
  async (thunkAPI) => {
    const response = await baseAxios.get(`/mappings/playlists`)
    return response.data
  }
)