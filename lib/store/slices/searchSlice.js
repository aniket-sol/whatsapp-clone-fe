import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  query: "",
  results: [],
  open: false,
  loading: false,
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setQuery: (state, { payload }) => {
      state.query = payload ?? "";
    },
    setResults: (state, { payload }) => {
      state.results = Array.isArray(payload) ? payload : [];
      state.error = null;
    },
    setOpen: (state, { payload }) => {
      state.open = payload ?? false;
    },
    setLoading: (state, { payload }) => {
      state.loading = payload ?? false;
    },
    setError: (state, { payload }) => {
      state.error = payload ?? null;
    },
    reset: () => initialState,
  },
});

export const { setQuery, setResults, setOpen, setLoading, setError, reset } = searchSlice.actions;
export default searchSlice.reducer;
