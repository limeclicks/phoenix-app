import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { getChannels, createChannel, updateChannel, removeChannel } from "./services/channel";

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
    builder.addCase(
      createChannel.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.channels.push(action.payload);
      }
    );
    builder.addCase(
      updateChannel.fulfilled,
      (state, action: PayloadAction<any>) => {
        const index = state.channels.findIndex(ch => ch._id === action.payload._id);
        if (index !== -1) {
          state.channels[index] = action.payload;
        }
      }
    );
    builder.addCase(
      removeChannel.fulfilled,
      (state, action: PayloadAction<any>) => {
        state.channels = state.channels.filter(ch => ch._id !== action.payload._id);
      }
    );
  },
});

export const { } = channelSlice.actions;
export default channelSlice.reducer;
