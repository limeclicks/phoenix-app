import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { fetchMappings, fetchPlaylistMappings } from './services/mappings'
import { fetchStore } from './services/stores'

export interface ILicense {
  id: string,
  name: string,
  price: number
}

export interface IStore {
  id: string,
  name: string,
  vanityUrl: string,
  logo: string,
  color: string,
  collections: Array<string>,
  internal: boolean,
  active: boolean,
  licensingType: string,
  licenses: Array<ILicense>
  primary?: boolean
}

export interface IStores {
  store?: IStore,
  loading: boolean,
  isPortal: boolean
  isSyncHit: boolean
}


const initialState = {
  isPortal: false,
  loading: false
} as IStores

const storesSlice = createSlice({
  name: 'stores',
  initialState,
  reducers: {
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload
    },
    setIsPortal(state, action: PayloadAction<boolean>) {
      state.isPortal = action.payload
    },
    setIsSyncHit(state, action: PayloadAction<boolean>) {
      state.isSyncHit = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchStore.fulfilled, (state, action: PayloadAction<IStore>) => {
      state.loading = false;
      state.store = action.payload;
      if (action.payload.vanityUrl.includes('synchits'))
        state.isSyncHit = true;
    });
    builder.addCase(fetchStore.rejected, (state, action: PayloadAction<any>) => {
      state.loading = false;
    });
  },
})

export const { setLoadingStatus, setIsPortal, setIsSyncHit } = storesSlice.actions
export default storesSlice.reducer