"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks";
import { useSelector } from "react-redux";
import { Sidebar } from "@/components/layout/Sidebar";
import { ChatBox } from "@/components/chat/ChatBox";
import { ChatPlaceholder } from "@/components/chat/ChatPlaceholder";

export function ChatHome() {
  const router = useRouter();
  const { isAuthenticated, loading: authLoading, initialized } = useAuth();
  const activeChatId = useSelector((state) => state.chats.activeChatId);

  useEffect(() => {
    if (!initialized || authLoading) return;
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }
  }, [initialized, isAuthenticated, authLoading, router]);

  if (!initialized || authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-100 dark:bg-zinc-900">
        <span className="text-zinc-500">Loading…</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-zinc-100 dark:bg-zinc-950">
      <Sidebar />
      <main className="flex min-w-0 flex-1">
        {activeChatId ? <ChatBox /> : <ChatPlaceholder />}
      </main>
    </div>
  );
}
