import axios from 'axios';

import {
  createAsyncThunk,
} from '@reduxjs/toolkit';


export const fetchStore = createAsyncThunk(
  'store/fetch',
  async (domain: string, thunkAPI) => {
    const response = await axios.get(`${process.env.assetsUrl}/store/${domain}`)
    return response.data
  }
)
