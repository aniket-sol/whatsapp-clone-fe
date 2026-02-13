"use client";

import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { usersApi } from "@/lib/api";
import { setQuery, setResults, setLoading, setError } from "@/lib/store/slices/searchSlice";

export function useUserSearch() {
  const dispatch = useDispatch();
  const { query, results, loading, error } = useSelector((state) => state.search);

  const search = useCallback(
    async (q) => {
      const term = (q ?? query ?? "").trim();
      dispatch(setQuery(term));
      if (!term) {
        dispatch(setResults([]));
        return;
      }
      dispatch(setLoading(true));
      dispatch(setError(null));
      try {
        const { data } = await usersApi.search(term);
        dispatch(setResults(data?.users ?? data ?? []));
      } catch (err) {
        dispatch(setError(err.response?.data?.message ?? err.message ?? "Search failed"));
        dispatch(setResults([]));
      } finally {
        dispatch(setLoading(false));
      }
    },
    [query, dispatch]
  );

  return { query, results, loading, error, search };
}
