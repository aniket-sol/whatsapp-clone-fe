import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  loading: false,
  error: null,
};

const contactsSlice = createSlice({
  name: "contacts",
  initialState,
  reducers: {
    setContacts: (state, { payload }) => {
      state.list = Array.isArray(payload) ? payload : [];
      state.error = null;
    },
    addContact: (state, { payload }) => {
      if (payload && !state.list.some((c) => c.id === payload.id)) {
        state.list.push(payload);
      }
    },
    setLoading: (state, { payload }) => {
      state.loading = payload ?? false;
    },
    setError: (state, { payload }) => {
      state.error = payload ?? null;
    },
    clear: () => initialState,
  },
});

export const { setContacts, addContact, setLoading, setError, clear } = contactsSlice.actions;
export default contactsSlice.reducer;
