import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import { register, login } from './services/auth'

interface IUser {
  email: string;
  firstName: string;
  lastName: string;
}

interface IAuth {
  token: string;
  status: string;
  loading: Boolean;
  error: '';
  user?: IUser;
} 

const initialState = {
  token: '',
  status: '',
  error: '',
  loading: false,
} as IAuth

const authSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setStatus(state, action: PayloadAction<string>) {
			state.status = action.payload
		},
    setLoadingStatus(state, action: PayloadAction<Boolean>) {
			state.loading = action.payload
		},
  },
  extraReducers: (builder) => {
    builder.addCase(register.fulfilled, (state, action: PayloadAction<any>) => {
      if (action.payload.message) {
        state.error = action.payload.message
      } else {
        state.token = action.payload.token
        state.user = action.payload.user
        state.error = ''
        state.status = ''
      }
      state.loading = false
    });
    // builder.addCase(resendConfirmation.fulfilled, (state, action) => {
    //   notification['success']({
    //     message: 'Sent!',
    //     description: 'Successfully sent email, please confirm it.',
    //   });
    //   state.loading = false;
    // });

    // builder.addCase(forgetPassword.fulfilled, (state, action) => {
    //   if (action.payload.errors) {
    //     const errors = Object.entries(action.payload.errors);
    //     state.forgetErrors = [errors.map( (error) => { return `${error[0]} ${error[1][0]}` } ).join(' ')];
    //   } else {
    //     state.popUp = false;
    //     notification['success']({
    //       message: 'Sent!',
    //       description: 'Successfully sent reset password instructions, please check your email.',
    //     });
    //   }
    //   state.loading = false;
    // });

  },

})

export const { setStatus, setLoadingStatus} = authSlice.actions
export default authSlice.reducer