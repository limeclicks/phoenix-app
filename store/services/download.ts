import baseAxios from './baseAxios'
import { saveAs } from 'file-saver';

import {
  createAsyncThunk,
} from '@reduxjs/toolkit';

export const fetchAllDownloads = createAsyncThunk(
  'download/all',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.get(`/downloads?page=${payload.page}&limit=${payload.limit}`)
    return response.data
  }
)

export const createDownload = createAsyncThunk(
  'download/create',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.post(`/downloads`, payload)
    return response.data
  }
)

export const updateDownload = createAsyncThunk(
  'download/update',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.patch(`/downloads/${payload.id}`, payload)
    return response.data
  }
)

export const removeDownload = createAsyncThunk(
  'download/remove',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.delete(`/downloads/${payload.id}`)
    return response.data
  }
)

export const bulkDownload = createAsyncThunk(
  'download/bulk',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.post(`/downloads/bulk`, payload)
    return response.data
  }
)

export const zipDownload = createAsyncThunk(
  'download/zip',
  async (payload: any, thunkAPI) => {
    const response = await baseAxios.get(`/downloads/playlist/zip/${payload.type}/${payload.playlistId}`)
    return response.data
  }
)

export const downloadAgreement = createAsyncThunk(
  'download/agreement', async(payload: any, thunkAPI) => {
    const response = await baseAxios.post('/users/pdf_download', payload, {
      responseType: 'arraybuffer',
      headers: {
        'Accept': "application/pdf"
      }
    });
    console.log("response.data::::::", response.data);
    const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'agreement.pdf');
      document.body.appendChild(link);
      link.click();
  }
)