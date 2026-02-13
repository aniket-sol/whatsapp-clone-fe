"use client";

import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { contactsApi } from "@/lib/api";
import { setContacts, addContact, setLoading, setError } from "@/lib/store/slices/contactsSlice";

export function useContacts() {
  const dispatch = useDispatch();
  const { list, loading, error } = useSelector((state) => state.contacts);
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  const fetchContacts = useCallback(async () => {
    if (!isAuthenticated) return;
    dispatch(setLoading(true));
    try {
      const { data } = await contactsApi.getContacts();
      dispatch(setContacts(data?.content ?? data ?? []));
    } catch (err) {
      dispatch(setError(err.response?.data?.message ?? err.message ?? "Failed to load contacts"));
    } finally {
      dispatch(setLoading(false));
    }
  }, [isAuthenticated, dispatch]);

  const addContactById = useCallback(
    async (userId) => {
      dispatch(setLoading(true));
      try {
        const { data } = await contactsApi.addContact(userId);
        const contact = data?.user ?? data;
        if (contact) dispatch(addContact(contact));
        return { success: true };
      } catch (err) {
        const msg = err.response?.data?.message ?? err.message ?? "Failed to add contact";
        dispatch(setError(msg));
        return { success: false, error: msg };
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  return { contacts: list, loading, error, fetchContacts, addContact: addContactById };
}
