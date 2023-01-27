import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface ICartItems {
  workingTitle?: string,
  id: number,
  licenseId: string,
}

export interface ICart {
  items: Array<ICartItems>
  loading: boolean,
  workingTitle: string
}


const initialState = {
  items: [],
  loading: false,
  workingTitle: ''
} as ICart

const cartSlice = createSlice({
	name: 'cart',
	initialState,
	reducers: {
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
    setWorkingTitle(state, action: PayloadAction<string>) {
      state.workingTitle = action.payload
    },    
    setCartItems(state, action: PayloadAction<Array<ICartItems>>) {
      state.items = action.payload
    },
  },
  extraReducers: (builder) => {
    // builder.addCase(fetchStore.fulfilled, (state, action: PayloadAction<IStore>) => {
    //   state.loading = false;
    //   state.store = action.payload;
    // });
  },
})

export const { setLoadingStatus } = cartSlice.actions
export default cartSlice.reducer