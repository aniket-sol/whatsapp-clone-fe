import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  activeChatId: null,
  messagesByChat: {},
  loading: false,
  messagesLoading: false,
  error: null,
};

const chatsSlice = createSlice({
  name: "chats",
  initialState,
  reducers: {
    setChats: (state, { payload }) => {
      state.list = Array.isArray(payload) ? payload : [];
      state.error = null;
    },
    setActiveChat: (state, { payload }) => {
      state.activeChatId = payload ?? null;
    },
    setMessages: (state, { payload }) => {
      const { chatId, messages } = payload ?? {};
      if (chatId) {
        state.messagesByChat[chatId] = Array.isArray(messages) ? messages : [];
      }
    },
    appendMessage: (state, { payload }) => {
      const { chatId, message } = payload ?? {};
      if (chatId && message) {
        if (!state.messagesByChat[chatId]) state.messagesByChat[chatId] = [];
        state.messagesByChat[chatId].push(message);
      }
    },
    addOrUpdateChat: (state, { payload }) => {
      if (!payload?.id) return;
      const idx = state.list.findIndex((c) => c.id === payload.id);
      if (idx >= 0) state.list[idx] = { ...state.list[idx], ...payload };
      else state.list.unshift(payload);
    },
    setLoading: (state, { payload }) => {
      state.loading = payload ?? false;
    },
    setMessagesLoading: (state, { payload }) => {
      state.messagesLoading = payload ?? false;
    },
    setError: (state, { payload }) => {
      state.error = payload ?? null;
    },
    clear: () => initialState,
  },
});

export const {
  setChats,
  setActiveChat,
  setMessages,
  appendMessage,
  addOrUpdateChat,
  setLoading,
  setMessagesLoading,
  setError,
  clear,
} = chatsSlice.actions;
export default chatsSlice.reducer;
