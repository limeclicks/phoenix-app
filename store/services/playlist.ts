import baseAxios from './baseAxios'
import {
  createAsyncThunk,
} from '@reduxjs/toolkit'

export const updateThumbnail = createAsyncThunk(
  'playList/updateThumbnail',
  async (file, thunkAPI) => {
    const response = await baseAxios.post(`/signer`, {
      // @ts-ignore
      filename: file.filename,
      // @ts-ignore
      filetype: file.filetype
    })

    const requestOptions = {
      method: 'PUT',
    // @ts-ignore
      headers: { 'Content-Type': file.filetype },
    // @ts-ignore
      body: file.src
    };
    const uploadRes = await fetch(response.data.presignedURL, requestOptions)
    return uploadRes.url.split('?')[0]
  }
)