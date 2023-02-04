import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface ILicenses {
  licenses: Array<any>,
  loading: boolean
}

const initialState = {
  licenses: [],
  loading: false
} as ILicenses

const storesSlice = createSlice({
	name: 'licenses',
	initialState,
	reducers: {
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
  },
  extraReducers: (builder) => {
    // builder.addCase(createLicense.fulfilled, (state, action: PayloadAction<any>) => {
    //   state.loading = false;
    // });
  },
})

export const { setLoadingStatus } = storesSlice.actions
export default storesSlice.reducer