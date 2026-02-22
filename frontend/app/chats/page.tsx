 "use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Avatar } from "../../components/avatar";

type ChatSummary = {
  id: string;
  partnerAlias: string;
};

export default function ChatsPage() {
  const [chats, setChats] = useState<ChatSummary[]>([]);

  useEffect(() => {
    async function loadChats() {
      try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/chats", {
          credentials: "include"
        });
        if (!response.ok) {
          return;
        }
        const data = (await response.json()) as { chats: ChatSummary[] };
        setChats(data.chats);
      } catch {
        setChats([]);
      }
    }
    loadChats();
  }, []);

  return (
    <main className="flex min-h-screen flex-col bg-background px-4 py-6 md:px-10">
      <section className="glass-panel mx-auto flex w-full max-w-3xl flex-1 flex-col p-6">
        <header className="mb-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-zinc-50">Chats</h1>
          <p className="text-xs text-zinc-400">
            Anonymous conversations you&apos;ve started or joined.
          </p>
        </header>

        {chats.length === 0 ? (
          <div className="flex flex-1 items-center justify-center text-xs text-zinc-400">
            No chats yet. Start one from your dashboard matches.
          </div>
        ) : (
          <ul className="flex flex-1 flex-col gap-3 text-sm">
            {chats.map((chat) => (
              <li key={chat.id}>
                <Link
                  href={`/chats/${chat.id}`}
                  className="flex items-center justify-between rounded-2xl border border-white/5 bg-gradient-to-r from-zinc-950/90 via-zinc-900/90 to-black px-4 py-3 text-zinc-100 shadow-[0_18px_40px_rgba(0,0,0,0.9)] transition hover:-translate-y-[1px] hover:shadow-[0_0_50px_rgba(190,242,100,0.35)]"
                >
                  <div className="flex items-center gap-3">
                    <Avatar alias={chat.partnerAlias} size="sm" />
                    <span className="text-sm font-medium">{chat.partnerAlias}</span>
                  </div>
                  <span className="text-[0.7rem] text-lime-300">Open chat</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
