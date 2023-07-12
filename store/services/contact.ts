import baseAxios from "./baseAxios";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const createCustomQuote = createAsyncThunk(
  "cutomQuote/create",
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.post(`/custom-quote`, payload);
    return response.data;
  }
);
