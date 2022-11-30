import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchMappings } from './services/mappings'

export interface IMaps {
  mappings: Array<IMapping>
}

export interface IMapping {
  key: string,
  value: string,
  type: string,
  count: number,
  meta: Array<IMapping>
}

const initialState = {
	mappings: []
} as IMaps

const mappingSlice = createSlice({
	name: 'search',
	initialState,
	reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchMappings.fulfilled, (state, action: PayloadAction<Array<IMapping>>) => {
      state.mappings = action.payload
    });
  },
})

export const {} = mappingSlice.actions
export default mappingSlice.reducer