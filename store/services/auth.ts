import baseAxios, { localStoreSave, localStoreGet } from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

export const signUp = createAsyncThunk(
  'auth/signUp',
  async (user, thunkAPI) => {
    const response = await baseAxios.post('/register', user)
    if (response.data.token) {
      localStoreSave('audioSocketToken', response.data.token)
      baseAxios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    return response.data
  }
)

export const signIn = createAsyncThunk(
  'auth/signIn',
  async (auth, thunkAPI) => {
    const response = await baseAxios.post('/login', auth)
    if (response.data.token) {
      localStoreSave('audioSocketToken', response.data.token)
      baseAxios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
    }
    return response.data
  }
)

export const fetchProfile = createAsyncThunk(
  'user/profile',
  async (auth, thunkAPI) => {
    let response = { data: null }
    const token = localStoreGet('audioSocketToken')
    if (token) {
      baseAxios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    try {
      response = await baseAxios.get('/users/profile')
    } catch (error) {

    }
    return response.data
  }
)

export const updateProfile = createAsyncThunk(
  'user/updateProfile',
  async (user: any, thunkAPI) => {
    const response = await baseAxios.patch('/users/profile', user)
    return response.data
  }
)

export const fetchFavorites = createAsyncThunk(
  'user/favorites',
  async (auth, thunkAPI) => {
    const response = await baseAxios.get('/tracks/user/favorites')
    return response.data
  }
)


export const forget = createAsyncThunk(
  'user/forget',
  async (user: any, thunkAPI) => {
    const response = await baseAxios.get(`/email/forgot-password/${user.email}`)
    return response.data
  }
)

export const reset = createAsyncThunk(
  'user/reset',
  async (body: any, thunkAPI) => {
    const response = await baseAxios.post('/reset_password', body)
    return response.data
  }
)

export const updatePassword = createAsyncThunk(
  'user/updatePassword',
  async (user: any, thunkAPI) => {
    const response = await baseAxios.patch('/password', user)
    return response.data
  }
)