import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  initialized: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, { payload }) => {
      state.user = payload?.user ?? null;
      state.token = payload?.token ?? null;
      state.isAuthenticated = Boolean(state.token);
      state.error = null;
    },
    setUser: (state, { payload }) => {
      state.user = payload ?? state.user;
    },
    setLoading: (state, { payload }) => {
      state.loading = payload ?? false;
    },
    setError: (state, { payload }) => {
      state.error = payload ?? null;
    },
    setInitialized: (state, { payload }) => {
      state.initialized = payload ?? true;
    },
    logout: () => initialState,
  },
});

export const { setCredentials, setUser, setLoading, setError, setInitialized, logout } = authSlice.actions;
export default authSlice.reducer;
