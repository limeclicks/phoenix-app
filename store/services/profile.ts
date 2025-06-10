import { createAsyncThunk } from "@reduxjs/toolkit";
import baseAxios from "./baseAxios";
import { profile } from "../profileSlice";

export const getProfile = createAsyncThunk<profile[]>(
  "profile/get",
  async (_, thunkAPI) => {
    try {
      const response = await baseAxios.get(`/profiles`);
      console.log("testing data", response.data);
      return response.data; // assuming this returns a single profile
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);
