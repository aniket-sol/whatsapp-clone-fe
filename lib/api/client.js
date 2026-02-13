import axios from "axios";
import { clearAuth } from "@/lib/utils/authStorage";

const getBaseURL = () => {
  if (typeof window !== "undefined") {
    return process.env.NEXT_PUBLIC_API_URL ?? "";
  }
  return process.env.NEXT_PUBLIC_API_URL ?? "";
};

const createClient = () => {
  const client = axios.create({
    baseURL: getBaseURL(),
    headers: {
      "Content-Type": "application/json",
    },
    timeout: 15000,
  });

  client.interceptors.request.use((config) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        clearAuth();
        if (typeof window !== "undefined") {
          window.dispatchEvent(new Event("auth:logout"));
        }
      }
      return Promise.reject(error);
    }
  );

  return client;
};

export const apiClient = createClient();
