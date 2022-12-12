import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

import { groupBy, cloneDeep, compact, uniq } from 'lodash'
import { ISearch } from '../searchSlice'

export const fetchTracks = createAsyncThunk(
  'tracks/fetchTracks',
  async (search: ISearch, thunkAPI) => {
    let query = ''
    let reconstructQuery = {}
    if (search.query.length > 0) {
      let queryObj = cloneDeep(search.query)
      let parentMissingOnjs = compact(queryObj.map((queryParentItem) => {
        if (queryParentItem.parent) {
          return {
            key: queryParentItem.parent,
            value: queryParentItem.parent,
            type: queryParentItem.parentType
          }
        }
      }))
      // @ts-ignore
      queryObj = queryObj.concat(parentMissingOnjs)
      const maps = groupBy(queryObj, (map) => map.type)
      for (const filterKey of Object.keys(maps)) {
        // @ts-ignore
        reconstructQuery[filterKey] = uniq(maps[filterKey].map((filterValue) => { return filterValue.value })) 
      }
      query = `&query=${JSON.stringify(reconstructQuery)}`
    }

    const response = await baseAxios.get(`/tracks/?page=${search.page}&limit=${search.limit}&sort=${JSON.stringify(search.sort)}${query}`)
    return response.data
  }
)