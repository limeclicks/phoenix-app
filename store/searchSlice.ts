import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchMappings, fetchExtraMappings } from './services/mappings'

export interface ISearch {
	query: any
	sort: any,
	limit: number,
	page: number,
	loading: Boolean,
	suggesstion: Array<IMapping>,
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
	query: {},
	sort: {},
	limit: 25,
	page: 1,
	loading: false,
	suggesstion: [],
	mappings: []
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
		setLoadingStatus(state, action: PayloadAction<Boolean>) {
			state.loading = action.payload
		},
	},
	extraReducers: (builder) => {
		builder.addCase(fetchMappings.fulfilled, (state, action: PayloadAction<Array<IMapping>>) => {
			state.mappings = action.payload
		});
		builder.addCase(fetchExtraMappings.fulfilled, (state, action: PayloadAction<Array<IMapping>>) => {
			state.mappings = action.payload
			state.loading = false
		});
	},
})

export const { updatePage, updateQuery, setLoadingStatus } = searchSlice.actions
export default searchSlice.reducer