import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import downloadSlice from "./downloadSlice";
import licensesSlice from "./licensesSlice";
import playerSlice from "./playerSlice";
import playListSlice from "./playListSlice";
import tracksSlice from "./tracksSlice";
import searchSlice from "./searchSlice";
import mappingSlice from "./mappingSlice";
import notificationSlice from "./notificationSlice";
import storesSlice from "./storesSlice";
import cartSlice from "./cartSlice";
import checkoutSlice from "./checkoutSlice";
import pricingSlice from "./pricingSlice";
import artistSlice from "./artistSlice";
import profileSlice from "./profileSlice";
import channelSlice from "./channelSlice";
import navigationSlice from "./navigationSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    cart: cartSlice,
    download: downloadSlice,
    licenses: licensesSlice,
    player: playerSlice,
    playList: playListSlice,
    tracks: tracksSlice,
    search: searchSlice,
    mappings: mappingSlice,
    notification: notificationSlice,
    stores: storesSlice,
    checkout: checkoutSlice,
    channels: channelSlice,
    pricing: pricingSlice,
    artist: artistSlice,
    profile: profileSlice,
    navigation: navigationSlice,
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch;
