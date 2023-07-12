import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { ITrack } from "./tracksSlice";
import { getPlans } from "./services/checkout";
import { createCustomQuote } from "./services/contact";

export interface ICheckout {
  drawer: boolean;
  option: string;
  optionSelected: boolean;
  currentTrack: ITrack;
  commercialOption: string;
  stripePopup: boolean;
  plans: any;
  isLoading: boolean;
  contactPopup: boolean;
}

const initialState = {
  drawer: false,
  option: "",
  optionSelected: false,
  currentTrack: {},
  commercialOption: "Commercial",
  stripePopup: false,
  plans: [],
  isLoading: false,
  contactPopup: false,
} as ICheckout;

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
    setDrawerStatus(state, action: PayloadAction<boolean>) {
      state.drawer = action.payload;
    },
    setCurrentTrack(state, action: PayloadAction<ITrack>) {
      state.currentTrack = action.payload;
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
    builder.addCase(
      createCustomQuote.fulfilled,
      (state, action: PayloadAction<boolean>) => {
        state.contactPopup = false;
      }
    );
  },
});

export const {
  setDrawerStatus,
  setOption,
  setOptionSelected,
  setCurrentTrack,
  setCommercialOption,
  setStripePopup,
  setIsLoading,
  setContactPopup,
} = playListSlice.actions;
export default playListSlice.reducer;
