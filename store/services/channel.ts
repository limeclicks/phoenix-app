import { createAsyncThunk } from "@reduxjs/toolkit";
import baseAxios from "./baseAxios";

export const getChannels = createAsyncThunk("channel/all", async (thunkAPI) => {
  const response = await baseAxios.get(`/api/v1/youtube_whitelisting/channels`);
  return response.data;
});

