import { createAsyncThunk } from "@reduxjs/toolkit";
import baseAxios from "./baseAxios";

export const getPlans = createAsyncThunk("checkout/plans", async (thunkAPI) => {
  const response = await baseAxios.get(`/v1/plans`);
  return response.data;
});
