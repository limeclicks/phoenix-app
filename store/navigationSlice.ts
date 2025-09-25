import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface NavigationState {
  isNavigating: boolean;
}

const initialState: NavigationState = {
  isNavigating: false,
};

const navigationSlice = createSlice({
  name: "navigation",
  initialState,
  reducers: {
    setNavigating: (state, action: PayloadAction<boolean>) => {
      state.isNavigating = action.payload;
    },
  },
});

export const { setNavigating } = navigationSlice.actions;
export default navigationSlice.reducer;