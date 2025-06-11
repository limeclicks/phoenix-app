import { createAsyncThunk } from "@reduxjs/toolkit";
import baseAxios from "./baseAxios";
import { profile } from "../profileSlice";

//  get profile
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

// create profile
export const create = createAsyncThunk<profile, Partial<profile>>(
  "profile/create",
  async (payload, thunkAPI) => {
    const response = await baseAxios.post(`/profiles/`, payload);
    return response.data;
  }
);

// update profile
export const updateProfile = createAsyncThunk(
  "profile/update",
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.patch(`/profiles/${payload.id}`, payload);
    return response.data;
  }
);
