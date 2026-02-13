"use client";

import { useContacts, useChats } from "@/hooks";
import { useSelector } from "react-redux";
import { getDisplayName } from "@/lib/utils/displayName";

function ContactItem({ contact, isActive, onClick }) {
  const displayName = getDisplayName(contact);
  const initial = displayName.charAt(0).toUpperCase();

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition ${
        isActive
          ? "bg-emerald-100 dark:bg-emerald-900/30"
          : "hover:bg-zinc-100 dark:hover:bg-zinc-700/50"
      }`}
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-medium ${
          isActive
            ? "bg-emerald-600 text-white dark:bg-emerald-500"
            : "bg-zinc-200 text-zinc-700 dark:bg-zinc-600 dark:text-zinc-200"
        }`}
      >
        {initial}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-zinc-900 dark:text-white">{displayName}</p>
        <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">{contact.username || contact.email || ""}</p>
      </div>
    </button>
  );
}

export function ContactList() {
  const { contacts, loading, error } = useContacts();
  const { openChat, createOrGetChat, activeChatId } = useChats();
  const chats = useSelector((state) => state.chats.list);

  const getChatForContact = (contact) => {
    return chats.find(
      (c) =>
        c.participants?.some((p) => p.id === contact.id) ||
        c.otherUser?.id === contact.id ||
        (c.participantIds && c.participantIds.includes(contact.id))
    );
  };

  const handleSelect = async (contact) => {
    const chat = getChatForContact(contact);
    if (chat) {
      openChat(chat.id);
    } else {
      await createOrGetChat(contact.id);
    }
  };

  if (error) {
    return (
      <div className="p-4 text-sm text-red-600 dark:text-red-400">{error}</div>
    );
  }

  if (loading && contacts.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center p-4">
        <span className="text-sm text-zinc-500">Loading contacts…</span>
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
        <p>No contacts yet.</p>
        <p>Use the search above to find and add people.</p>
      </div>
    );
  }

  return (
    <ul className="flex-1 space-y-0.5 overflow-auto py-2">
      {contacts.map((contact) => {
        const chat = getChatForContact(contact);
        return (
            <ContactItem
              key={contact.contactId}
              contact={contact}
              isActive={activeChatId === chat?.id}
              onClick={() => handleSelect(contact)}
            />
        );
      })}
    </ul>
  );
}
