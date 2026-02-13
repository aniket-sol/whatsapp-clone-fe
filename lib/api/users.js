import { apiClient } from "./client";

export const usersApi = {
  search: (query) =>
    apiClient.get("/users/search", { params: { query: query } }),

  getById: (id) =>
    apiClient.get(`/users/${id}`),

};
