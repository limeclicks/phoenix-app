import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface ICartItems {
  id: string,
  name: string,
  vanityUrl: string,
  logo: string,
  color: string,
  collections: Array<string>,
  internal: boolean,
  active: boolean,
  licensingType: boolean,
  licenses: Array<{
    name: string,
    price: number
  }>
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

const storesSlice = createSlice({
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

export const { setLoadingStatus } = storesSlice.actions
export default storesSlice.reducer