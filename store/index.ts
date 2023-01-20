import { configureStore } from '@reduxjs/toolkit'
import authSlice from './authSlice'
import downloadSlice from './downloadSlice'
import playerSlice from './playerSlice'
import playListSlice from './playListSlice'
import tracksSlice from './tracksSlice'
import searchSlice from './searchSlice'
import mappingSlice from './mappingSlice'
import notificationSlice from './notificationSlice'

export const store = configureStore({
  reducer: {
    auth: authSlice,
    download: downloadSlice,
    player: playerSlice,
    playList: playListSlice,
    tracks: tracksSlice,
    search: searchSlice,
    mappings: mappingSlice,
    notification: notificationSlice
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch