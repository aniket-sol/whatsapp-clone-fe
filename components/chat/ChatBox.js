"use client";

import { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { useChats } from "@/hooks";
import { getDisplayName } from "@/lib/utils/displayName";
import { MessageBubble } from "./MessageBubble";

function getChatPartner(chat, currentUserId) {
  const participants = chat.participants ?? [];
  const other = participants.find((p) => p.id !== currentUserId);
  if (other) return other;
  return chat.otherUser ?? null;
}

export function ChatBox() {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);
  const { activeChatId, activeMessages, messagesLoading, sendMessage } = useChats();
  const chats = useSelector((state) => state.chats.list);
  const currentUserId = useSelector((state) => state.auth.user?.id);

  const chat = chats.find((c) => c.id === activeChatId);
  const partner = chat ? getChatPartner(chat, currentUserId) : null;
  const partnerName = getDisplayName(partner) || partner?.email || "Chat";

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages.length]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || !activeChatId) return;
    const content = input;
    setInput("");
    await sendMessage(activeChatId, content);
    scrollToBottom();
  };

  if (!activeChatId) return null;

  return (
    <div className="flex flex-1 flex-col bg-white dark:bg-zinc-900">
      <header className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-700">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-sm font-medium text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300">
          {(partnerName || "?").charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold text-zinc-900 dark:text-white">
            {partnerName}
          </h2>
          {partner?.email && (
            <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
              {partner.email}
            </p>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-auto p-4">
        {messagesLoading && activeMessages.length === 0 ? (
          <div className="flex justify-center py-8">
            <span className="text-sm text-zinc-500">Loading messages…</span>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {activeMessages.map((msg, index) => (
              <MessageBubble
                key={msg.id || msg._id || `msg-${index}`}
                message={msg}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex gap-2 border-t border-zinc-200 p-3 dark:border-zinc-700"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-500 outline-none transition focus:border-emerald-500 focus:bg-white dark:border-zinc-600 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-400 dark:focus:bg-zinc-700"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600"
        >
          Send
        </button>
      </form>
    </div>
  );
}
