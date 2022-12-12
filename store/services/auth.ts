import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

export const signUp = createAsyncThunk(
  'auth/signUp',
  async (user, thunkAPI) => {
    const response = await baseAxios.post('/register', user)
    return response.data
  }
)

export const signIn = createAsyncThunk(
  'auth/signIn',
  async (auth, thunkAPI) => {
    const response = await baseAxios.post('/login', auth)
    return response.data
  }
)