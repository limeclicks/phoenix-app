import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { fetchExtraMappings } from "./services/mappings";

export interface ISearch {
  query: Array<IMapping>;
  sort: any;
  limit: number;
  page: number;
  loading: boolean;
  suggestions: Array<IMapping>;
  isSFX: boolean;
}

export interface IMapping {
  _id: string;
  key: string;
  value: string;
  type: string;
  count?: number;
  SFXcount?: number;
  parent?: string;
  parentType?: string;
  meta?: Array<IMapping>;
}

const initialState = {
  query: [],
  sort: {
    featured: -1,
    createdAt: -1
  },
  limit: 50,
  page: 1,
  loading: false,
  suggestions: [],
  isSFX: false,
} as ISearch;

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    updateLimit(state, action: PayloadAction<ISearch>) {
      state.limit = action.payload.limit;
    },
    updatePage(state, action: PayloadAction<ISearch>) {
      state.page = action.payload.page;
    },
    updateQuery(state, action: PayloadAction<ISearch>) {
      state.query = action.payload.query;
      state.sort = action.payload.sort;
      state.page = 1;
    },
    setLoadingStatus(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    emptySuggestions(state, action: PayloadAction<boolean>) {
      state.suggestions = [];
    },
    setSFXStatus(state, action: PayloadAction<boolean>) {
      state.isSFX = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(
      fetchExtraMappings.fulfilled,
      (state, action: PayloadAction<Array<IMapping>>) => {
        state.suggestions = action.payload;
        state.loading = false;
      }
    );
  },
});

export const {
  updatePage,
  updateQuery,
  updateLimit,
  setLoadingStatus,
  emptySuggestions,
  setSFXStatus
} = searchSlice.actions;
export default searchSlice.reducer;
