"use client";

import { useSelector } from "react-redux";

export function MessageBubble({ message }) {
  const currentUserId = useSelector((state) => state.auth.user?.id);
  const isOwn = message.senderId === currentUserId || message.sender?.id === currentUserId;

  return (
    <div
      className={`flex w-full ${isOwn ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2 ${
          isOwn
            ? "rounded-br-md bg-emerald-600 text-white dark:bg-emerald-500"
            : "rounded-bl-md bg-zinc-200 text-zinc-900 dark:bg-zinc-600 dark:text-zinc-100"
        }`}
      >
        <p className="break-words text-sm">{message.content || message.text}</p>
        {message.createdAt && (
          <p
            className={`mt-0.5 text-xs ${isOwn ? "text-emerald-100" : "text-zinc-500 dark:text-zinc-400"}`}
          >
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        )}
      </div>
    </div>
  );
}
