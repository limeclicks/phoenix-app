import { configureStore } from '@reduxjs/toolkit'
import playerSlice from './playerSlice'
import tracksSlice from './tracksSlice'

export const store = configureStore({
  reducer: {
    player: playerSlice,
    tracks: tracksSlice
  },
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch