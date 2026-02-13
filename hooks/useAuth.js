"use client";

import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authApi } from "@/lib/api";
import { persistAuth, clearAuth, getStoredAuth } from "@/lib/utils/authStorage";
import { setCredentials, setLoading, setError, setInitialized, logout as logoutAction } from "@/lib/store/slices/authSlice";

export function useAuth() {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated, loading, initialized, error } = useSelector((state) => state.auth);

  const login = useCallback(
    async (username, password) => {
      dispatch(setLoading(true));
      dispatch(setError(null));
      try {
        const { data } = await authApi.login(username, password);
        const t = data?.token ?? data?.accessToken;
        const u = data?.user ?? data;
        persistAuth(t, u);
        dispatch(setCredentials({ user: u, token: t }));
        return { success: true };
      } catch (err) {
        const msg = err.response?.data?.message ?? err.message ?? "Login failed";
        dispatch(setError(msg));
        return { success: false, error: msg };
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const register = useCallback(
    async (payload) => {
      dispatch(setLoading(true));
      dispatch(setError(null));
      try {
        const { data } = await authApi.register(payload);
        const t = data?.token ?? data?.accessToken;
        const u = data?.user ?? data;
        persistAuth(t, u);
        dispatch(setCredentials({ user: u, token: t }));
        return { success: true };
      } catch (err) {
        const msg = err.response?.data?.message ?? err.message ?? "Registration failed";
        dispatch(setError(msg));
        return { success: false, error: msg };
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const logout = useCallback(() => {
    clearAuth();
    dispatch(logoutAction());
  }, [dispatch]);

  const fetchMe = useCallback(async () => {
    if (!token) return;
    dispatch(setLoading(true));
    try {
      const { data } = await authApi.me();
      const u = data?.user ?? data;
      persistAuth(token, u);
      dispatch(setCredentials({ user: u, token }));
    } catch {
      clearAuth();
      dispatch(logoutAction());
    } finally {
      dispatch(setLoading(false));
    }
  }, [token, dispatch]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const { token: t, user: storedUser } = getStoredAuth();
    if (!t) {
      dispatch(setInitialized(true));
      return;
    }
    dispatch(setCredentials({ token: t, user: storedUser }));
    dispatch(setInitialized(true));
  }, [dispatch]);

  useEffect(() => {
    const handler = () => dispatch(logoutAction());
    window.addEventListener("auth:logout", handler);
    return () => window.removeEventListener("auth:logout", handler);
  }, [dispatch]);

  return { user, token, isAuthenticated, loading, initialized, error, login, register, logout, fetchMe };
}
