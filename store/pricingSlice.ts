import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { getPlans } from "./services/checkout";

export interface IPricing {
  option: string;
  optionSelected: boolean;
  commercialOption: string;
  stripePopup: boolean;
  plans: any;
  isLoading: boolean;
  contactPopup: boolean;
}

const initialState = {
  option: "",
  optionSelected: false,
  commercialOption: "Commercial",
  stripePopup: false,
  plans: [],
  isLoading: false,
  contactPopup: false,
} as IPricing;

const playListSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    setOption(state, action: PayloadAction<string>) {
      state.option = action.payload;
    },
    setOptionSelected(state, action: PayloadAction<boolean>) {
      state.optionSelected = action.payload;
    },

    setCommercialOption(state, action: PayloadAction<string>) {
      state.commercialOption = action.payload;
    },
    setStripePopup(state, action: PayloadAction<boolean>) {
      state.stripePopup = action.payload;
    },
    setIsLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setContactPopup(state, action: PayloadAction<boolean>) {
      state.contactPopup = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      getPlans.fulfilled,
      (state, action: PayloadAction<any[]>) => {
        state.plans = action.payload;
      }
    );
  },
});

export const {
  setOption,
  setOptionSelected,
  setCommercialOption,
  setStripePopup,
  setIsLoading,
  setContactPopup,
} = playListSlice.actions;
export default playListSlice.reducer;
