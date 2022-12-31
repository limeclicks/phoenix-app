import axios from 'axios'
import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit'

export const updateThumbnail = createAsyncThunk(
  'playList/updateThumbnail',
  async (thunkAPI, file) => {
    const response = await baseAxios.post(`/signer`, {
      filename: file.name,
      type: file.type
    })
    debugger
    //   return response.data
  }
)