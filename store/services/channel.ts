import { createAsyncThunk } from "@reduxjs/toolkit";
import baseAxios from "./baseAxios";

export const getChannels = createAsyncThunk("channel/all", async (thunkAPI) => {
  const response = await baseAxios.get(`/api/v1/youtube_whitelisting/channels`);
  return response.data;
});

export const createChannel = createAsyncThunk("channel/create", async (channelId: string, thunkAPI) => {
  const response = await baseAxios.post(`/api/v1/youtube_whitelisting/channels`, { channel_id: channelId });
  return response.data;
});

export const updateChannel = createAsyncThunk("channel/update", async (payload: { id: string; channel: string }, thunkAPI) => {
  const response = await baseAxios.patch(`/api/v1/youtube_whitelisting/channels/${payload.id}`, { channel_id: payload.channel });
  return response.data;
});

export const removeChannel = createAsyncThunk("channel/remove", async (channelId: string, thunkAPI) => {
  const response = await baseAxios.delete(`/api/v1/youtube_whitelisting/channels/${channelId}`, {
    data: { channel_id: channelId }
  });
  return response.data;
});

