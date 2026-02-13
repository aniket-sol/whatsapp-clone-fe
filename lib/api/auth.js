import { apiClient } from "./client";

export const authApi = {
  login: (username, password) =>
    apiClient.post("/auth/login", { username, password }),

  register: (payload) =>
    apiClient.post("/users", payload),

  me: () =>
    apiClient.get("/auth/me"),

  logout: () =>
    apiClient.post("/auth/logout").catch(() => ({ data: null })),
};
