"use client";

import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { chatsApi } from "@/lib/api";
import {
  setChats,
  setActiveChat,
  setMessages,
  appendMessage,
  addOrUpdateChat,
  setLoading,
  setMessagesLoading,
  setError,
} from "@/lib/store/slices/chatsSlice";

export function useChats() {
  const dispatch = useDispatch();
  const { list, activeChatId, messagesByChat, loading, messagesLoading, error } = useSelector(
    (state) => state.chats
  );
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const fetchChats = useCallback(async () => {
    if (!isAuthenticated) return;
    dispatch(setLoading(true));
    try {
      const { data } = await chatsApi.list();
      dispatch(setChats(data?.chats ?? data ?? []));
    } catch (err) {
      dispatch(setError(err.response?.data?.message ?? err.message ?? "Failed to load chats"));
    } finally {
      dispatch(setLoading(false));
    }
  }, [isAuthenticated, dispatch]);

  const openChat = useCallback(
    (chatId) => {
      dispatch(setActiveChat(chatId));
    },
    [dispatch]
  );

  const fetchMessages = useCallback(
    async (chatId) => {
      if (!chatId) return;
      dispatch(setMessagesLoading(true));
      try {
        const { data } = await chatsApi.getMessages(chatId);
        const messages = data?.messages ?? data ?? [];
        dispatch(setMessages({ chatId, messages }));
      } catch (err) {
        dispatch(setError(err.response?.data?.message ?? err.message ?? "Failed to load messages"));
      } finally {
        dispatch(setMessagesLoading(false));
      }
    },
    [dispatch]
  );

  const sendMessage = useCallback(
    async (chatId, content) => {
      if (!chatId || !content?.trim()) return { success: false };
      try {
        const { data } = await chatsApi.sendMessage(chatId, content.trim());
        const message = data?.message ?? data;
        if (message) dispatch(appendMessage({ chatId, message }));
        return { success: true };
      } catch (err) {
        return {
          success: false,
          error: err.response?.data?.message ?? err.message ?? "Failed to send",
        };
      }
    },
    [dispatch]
  );

  const createOrGetChat = useCallback(
    async (userId) => {
      try {
        const { data } = await chatsApi.createOrGet(userId);
        const chat = data?.chat ?? data;
        if (chat) {
          dispatch(addOrUpdateChat(chat));
          dispatch(setActiveChat(chat.id));
          return { success: true, chat };
        }
        return { success: false };
      } catch (err) {
        return {
          success: false,
          error: err.response?.data?.message ?? err.message ?? "Failed to create chat",
        };
      }
    },
    [dispatch]
  );

  useEffect(() => {
    fetchChats();
  }, [fetchChats]);

  useEffect(() => {
    if (activeChatId) fetchMessages(activeChatId);
  }, [activeChatId, fetchMessages]);

  const activeMessages = activeChatId ? (messagesByChat[activeChatId] ?? []) : [];

  return {
    chats: list,
    activeChatId,
    activeMessages,
    loading,
    messagesLoading,
    error,
    fetchChats,
    openChat,
    sendMessage,
    createOrGetChat,
  };
}
