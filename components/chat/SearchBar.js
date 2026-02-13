"use client";

import { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useUserSearch, useContacts, useChats } from "@/hooks";
import { getDisplayName } from "@/lib/utils/displayName";
import { setOpen, setQuery, reset } from "@/lib/store/slices/searchSlice";

export function SearchBar() {
  const dispatch = useDispatch();
  const [input, setInput] = useState("");
  const { search, results, loading } = useUserSearch();
  const { addContact, contacts } = useContacts();
  const { createOrGetChat } = useChats();
  const open = useSelector((state) => state.search.open);
  const currentUserId = useSelector((state) => state.auth.user?.id);

  const contactIds = contacts.map((c) => c.contactId);
  const handleSearch = useCallback(
    (e) => {
      e?.preventDefault();
      search(input);
      dispatch(setOpen(true));
    },
    [input, search, dispatch]
  );

  const handleAddAndChat = useCallback(
    async (user) => {
      const alreadyContact = contactIds.includes(user.id);
      if (!alreadyContact) await addContact(user.id);
      await createOrGetChat(user.id);
      setInput("");
      dispatch(setQuery(""));
      dispatch(reset());
      dispatch(setOpen(false));
    },
    [contactIds, addContact, createOrGetChat, dispatch]
  );

  const closeSearch = useCallback(() => {
    dispatch(setOpen(false));
  }, [dispatch]);

  return (
    <div className="relative">
      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onFocus={() => input && dispatch(setOpen(true))}
          placeholder="Search users to add..."
          className="flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 placeholder-zinc-500 outline-none transition focus:border-emerald-500 focus:bg-white dark:border-zinc-600 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400 dark:focus:bg-zinc-700"
        />
        <button
          type="submit"
          className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
        >
          Search
        </button>
      </form>
      {open && (input || results.length > 0) && (
        <>
          <div
            className="fixed inset-0 z-10"
            aria-hidden
            onClick={closeSearch}
          />
          <div className="absolute left-0 right-0 top-full z-20 mt-1 max-h-64 overflow-auto rounded-lg border border-zinc-200 bg-white shadow-lg dark:border-zinc-600 dark:bg-zinc-800">
            {loading ? (
              <div className="p-4 text-center text-sm text-zinc-500">Searching…</div>
            ) : results.length === 0 && input.trim() ? (
              <div className="p-4 text-center text-sm text-zinc-500">No users found</div>
            ) : (
              <ul className="py-1">
                {results
                  .filter((u) => u.id !== currentUserId)
                  .map((user) => (
                    <li key={user.id}>
                      <button
                        type="button"
                        onClick={() => handleAddAndChat(user)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition hover:bg-zinc-100 dark:hover:bg-zinc-700"
                      >
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-medium text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
                          {getDisplayName(user).charAt(0).toUpperCase()}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-medium text-zinc-900 dark:text-white">
                            {getDisplayName(user)}
                          </p>
                          {user.email && (
                            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                              {user.email}
                            </p>
                          )}
                        </div>
                        {contactIds.includes(user.id) ? (
                          <span className="text-xs text-zinc-400">Added</span>
                        ) : (
                          <span className="text-xs text-emerald-600 dark:text-emerald-400">
                            Add & chat
                          </span>
                        )}
                      </button>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
}
