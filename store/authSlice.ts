import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface IAuth {
  state: string,
  loading: Boolean
} 

const initialState = {
  state: '',
  loading: false
} as IAuth

const mappingSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setStateStatus(state, action: PayloadAction<Boolean>) {
			state.loading = action.payload
		},
    setLoadingStatus(state, action: PayloadAction<Boolean>) {
			state.loading = action.payload
		},
  },

})

export const { setStateStatus, setLoadingStatus} = mappingSlice.actions
export default mappingSlice.reducer