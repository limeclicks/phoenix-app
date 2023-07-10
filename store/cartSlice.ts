import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { createLicense } from './services/license';
import { ITrack } from './tracksSlice'
import { ILicense } from './storesSlice'
import { localStoreSave, localStoreDelete } from './services/baseAxios'

export interface ICartItems {
  workingTitle?: string,
  track: ITrack,
  license: ILicense
}

export interface ICart {
  items: Array<ICartItems>
  loading: boolean,
  redirect: boolean,
  workingTitle: string
}


const initialState = {
  items: [],
  loading: false,
  workingTitle: '',
  redirect: false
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
    resetRedirect(state) {
      state.redirect = false
    },
  },
  extraReducers: (builder) => {
    builder.addCase(createLicense.fulfilled, (state, action: PayloadAction<any>) => {
      state.loading = false
      state.redirect = true
      state.items = []
      state.workingTitle = ''
      localStoreDelete('cart')
    });
  },
})

export const { setLoadingStatus, setWorkingTitle, setCartItems, resetRedirect} = cartSlice.actions
export default cartSlice.reducer