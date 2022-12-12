import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

export const register = createAsyncThunk(
  'auth/register',
  async (user, thunkAPI) => {
    const response = await baseAxios.post('/register', user)
    return response.data
  }
)

export const login = createAsyncThunk(
  'auth/register',
  async (auth, thunkAPI) => {
    const response = await baseAxios.post('/login', auth)
    return response.data
  }
)