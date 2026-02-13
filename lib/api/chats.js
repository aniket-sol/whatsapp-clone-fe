import { apiClient } from "./client";

export const chatsApi = {
  list: () =>
    apiClient.get("/chats"),

  getById: (id) =>
    apiClient.get(`/chats/${id}`),

  getMessages: (chatId, params = {}) =>
    apiClient.get(`/chats/${chatId}/messages`, { params }),

  sendMessage: (chatId, content) =>
    apiClient.post(`/chats/${chatId}/messages`, { content }),

  createOrGet: (userId) =>
    apiClient.post("/chats", { userId }),
};
