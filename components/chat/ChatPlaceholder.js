"use client";

export function ChatPlaceholder() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50/50 dark:bg-zinc-900/50">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-zinc-200/80 dark:bg-zinc-700/50">
        <svg
          className="h-12 w-12 text-zinc-400 dark:text-zinc-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
          />
        </svg>
      </div>
      <p className="mt-4 text-lg font-medium text-zinc-600 dark:text-zinc-400">
        Your chats
      </p>
      <p className="mt-1 max-w-xs text-center text-sm text-zinc-500 dark:text-zinc-500">
        Select a contact from the list or search for someone to start a conversation.
      </p>
    </div>
  );
}
