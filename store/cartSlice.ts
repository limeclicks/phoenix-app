import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { ITrack } from './tracksSlice'
import { ILicense } from './storesSlice'
import { localStoreSave } from './services/baseAxios'

export interface ICartItems {
  workingTitle?: string,
  track: ITrack,
  license: ILicense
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
      localStoreSave('cart', JSON.stringify(action.payload))
    },
  },
  extraReducers: (builder) => {
    // builder.addCase(fetchStore.fulfilled, (state, action: PayloadAction<IStore>) => {
    //   state.loading = false;
    //   state.store = action.payload;
    // });
  },
})

export const { setLoadingStatus, setWorkingTitle, setCartItems} = cartSlice.actions
export default cartSlice.reducer