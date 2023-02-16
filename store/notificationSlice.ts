import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { forget, reset } from './services/auth'
import { create, update, remove } from './services/playlist'
import { createDownload, removeDownload } from './services/download' 

interface INotification {
  message: string;
  description: string;
  type: string
  duration?: number;
  placement?: string;
}

const initialState = {
  message: '',
  description: '',
  type: '',
  duration: 3,
  placement: 'topLeft'
} as INotification


const notificationSlice = createSlice({
  name: 'notification',
  initialState,
  reducers: {
    displayNotification(state, action: PayloadAction<INotification>) {
      state = action.payload
    },
    emptyNotification(state) {
      state.message = ''
      state.description =  ''
      state.type = ''
    },
    setNotification(state, action: PayloadAction<INotification>) {
      state.message = action.payload.message
      state.description = action.payload.description
      state.type = action.payload.type
    },
  },
  extraReducers: (builder) => {
    builder.addCase(create.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = 'Successfully created!' 
      state.description = `${action.payload.data.title} playlist saved!`
      state.type = 'success'
    })
    builder.addCase(update.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = 'Successfully updated!' 
      state.description = `${action.payload.data.title} playlist saved!`
      state.type = 'success'
    })
    builder.addCase(remove.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = 'Successfully removed!' 
      state.description = `Playlist removed!`
      state.type = 'warning'
    })
    builder.addCase(createDownload.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = 'Downloading Started!' 
      state.description = `Successfully added to download list. `
      state.type = 'success'
    })
    builder.addCase(removeDownload.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = 'Successfully removed!' 
      state.description = `Download removed!`
      state.type = 'warning'
    })
    builder.addCase(forget.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = 'Email sent!' 
      state.description = `Please check your email for reset email.`
      state.type = 'success'
    })
    builder.addCase(reset.fulfilled, (state, action: PayloadAction<any>) => {
      state.message = 'Password Reset!' 
      state.description = `Please sign in with new password!`
      state.type = 'success'
    })
  }
})

export const { displayNotification, emptyNotification, setNotification } = notificationSlice.actions
export default notificationSlice.reducer