import baseAxios, { localStoreSave, localStoreGet } from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

export const signUp = createAsyncThunk(
  'auth/signUp',
  async (user, thunkAPI) => {
    const response = await baseAxios.post('/register', user)
    localStoreSave('audioSockettoken', response.data.token)
    return response.data
  }
)

export const signIn = createAsyncThunk(
  'auth/signIn',
  async (auth, thunkAPI) => {
    const response = await baseAxios.post('/login', auth)
    localStoreSave('audioSockettoken', response.data.token)
    return response.data
  }
)

export const fetchProfile = createAsyncThunk(
  'user/profile',
  async (auth, thunkAPI) => {
    let response = { data: null }
    const token = localStoreGet('audioSockettoken')
    if(token) {
      baseAxios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    console.log("***************")
    console.log("***************")
    console.log(baseAxios.defaults.headers.common)
    console.log("***************")
    console.log("***************")
    try {
      response = await baseAxios.get('/users/profile')
    } catch (error) {

    }
    return response.data
  }
)

