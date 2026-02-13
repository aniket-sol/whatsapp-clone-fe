"use client";

import Link from "next/link";
import { useAuth } from "@/hooks";
import { getDisplayName } from "@/lib/utils/displayName";
import { SearchBar } from "@/components/chat/SearchBar";
import { ContactList } from "@/components/chat/ContactList";

export function Sidebar() {
  const { user, logout } = useAuth();
  const displayName = getDisplayName(user) || "User";

  return (
    <aside className="flex w-80 flex-col border-r border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      <header className="flex items-center justify-between gap-2 border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-medium text-white">
            {displayName.charAt(0).toUpperCase()}
          </span>
          <span className="truncate text-sm font-medium text-zinc-900 dark:text-white">
            {displayName}
          </span>
        </div>
        <Link
          href="/login"
          onClick={(e) => {
            e.preventDefault();
            logout();
            window.location.href = "/login";
          }}
          className="rounded-lg px-2 py-1.5 text-xs font-medium text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-white"
        >
          Logout
        </Link>
      </header>
      <div className="border-b border-zinc-200 p-3 dark:border-zinc-700">
        <SearchBar />
      </div>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="px-2 py-1 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Contacts
        </div>
        <ContactList />
      </div>
    </aside>
  );
}
