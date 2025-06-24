import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { getChannels } from "./services/channel";

export interface IChannel {
  _id: string;
  channel: string;
  status: boolean;
  error: string;
}

export interface IChannels {
  channels: IChannel[];
}

const initialState = {
  channels: [],
} as IChannels;

const channelSlice = createSlice({
  name: "channels",
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder.addCase(
      getChannels.fulfilled,
      (state, action: PayloadAction<any[]>) => {
        state.channels = action.payload;
      }
    );
  },
});

export const { } = channelSlice.actions;
export default channelSlice.reducer;
