import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface ISearch {
	query: any
	sort: any,
	limit: number,
	page: number
}

const initialState = {
	query: {},
	sort: {},
	limit: 25,
	page: 1,
} as ISearch

const searchSlice = createSlice({
	name: 'search',
	initialState,
	reducers: {
		updatePage(state, action: PayloadAction<ISearch>) {
			state.page = action.payload.page
		},
    updateQuery(state, action: PayloadAction<ISearch>) {
			state.query = action.payload.query
		},
	},
})

export const { updatePage, updateQuery } = searchSlice.actions
export default searchSlice.reducer