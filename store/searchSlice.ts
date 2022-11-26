import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface ISearch {
	id: number,
	query: any
	sort: any,
	page: number
}

const initialState = {
	id: 0,
	query: {},
	sort: {},
	page: 1
} as ISearch

const searchSlice = createSlice({
	name: 'search',
	initialState,
	reducers: {
		updatePage(state, action: PayloadAction<ISearch>) {
		},
	},
})

export const { updatePage } = searchSlice.actions
export default searchSlice.reducer