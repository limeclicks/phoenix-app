import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface IPlayList {
  drawer: Boolean,
  loading: Boolean,
  items: Array<any>
}

const initialState = {
  drawer: false,
  loading: false,
  items: []
} as IPlayList

const playListSlice = createSlice({
  name: 'playList',
  initialState,
  reducers: {
    setLoadingStatus(state, action: PayloadAction<Boolean>) {
      state.loading = action.payload
    },
    updateItems(state, action: PayloadAction<any>) {
      state.items = action.payload
    },
    setDrawerStatus(state, action: PayloadAction<Boolean>) {
      state.drawer = action.payload
    }
  },
})

export const { setLoadingStatus, updateItems, setDrawerStatus } = playListSlice.actions
export default playListSlice.reducer