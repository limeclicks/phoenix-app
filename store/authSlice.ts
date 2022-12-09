import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface IAuth {
  status: string,
  loading: Boolean
} 

const initialState = {
  status: '',
  loading: false
} as IAuth

const authSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<Boolean>) {
			state.status = action.payload
		},
    setLoadingStatus(state, action: PayloadAction<Boolean>) {
			state.loading = action.payload
		},
  },

})

export const { setStatus, setLoadingStatus} = authSlice.actions
export default authSlice.reducer