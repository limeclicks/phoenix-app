import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchMappings, fetchPlaylistMappings } from './services/mappings'

export interface IMaps {
  mappings: Array<IMapping>,
  playlists: Array<IMapping>
}

export interface IMapping {
  _id: string;
  key: string,
  value: string,
  type: string,
  count: number,
  meta: Array<IMapping>
}

const initialState = {
	mappings: [],
  playlists: []
} as IMaps

const mappingSlice = createSlice({
	name: 'mapping',
	initialState,
	reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchMappings.fulfilled, (state, action: PayloadAction<Array<IMapping>>) => {
      state.mappings = action.payload
    });
    builder.addCase(fetchPlaylistMappings.fulfilled, (state, action: PayloadAction<Array<IMapping>>) => {
      state.playlists = action.payload
    });
  },
})

export const {} = mappingSlice.actions
export default mappingSlice.reducer