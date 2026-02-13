import { apiClient } from "./client";

export const contactsApi = {
  getContacts: () =>
    apiClient.get("/contacts"),

  addContact: (userId) =>
    apiClient.post(`/contacts/${userId}`),
};
