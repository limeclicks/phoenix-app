import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

import { groupBy, isEmpty } from 'lodash'
import { ISearch } from '../searchSlice'

export const fetchTracks = createAsyncThunk(
  'tracks/fetchTracks',
  async (search: ISearch, thunkAPI) => {
    let query = ''
    let resconstructQuery = {}
    if (search.query.length > 0) {
      const maps = groupBy(search.query, (map) => map.type)
      for( const filterKey of Object.keys(maps)) {
        resconstructQuery[filterKey] = maps[filterKey].map( (filterValue) => { return filterValue.value })
      }
      query = `&query=${JSON.stringify(resconstructQuery)}`
    }
    const response = await baseAxios.get(`/tracks/?page=${search.page}&limit=${search.limit}${query}`)
    return response.data
  }
)