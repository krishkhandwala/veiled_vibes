"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { getSocketClient } from "../../../lib/socketClient";
import { Avatar } from "../../../components/avatar";

type ChatMessage = {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
};

export default function ChatPage() {
  const params = useParams<{ chatId: string }>();
  const chatId = params.chatId;
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [meId, setMeId] = useState<string | null>(null);
  const [partnerAlias, setPartnerAlias] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    async function loadMe() {
      try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/auth/me", {
          credentials: "include"
        });
        if (!response.ok) {
          return;
        }
        const data = await response.json();
        setMeId(data.user.id as string);
      } catch {
        setMeId(null);
      }
    }
    loadMe();
  }, []);

  useEffect(() => {
    async function loadChatMeta() {
      try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/chats", {
          credentials: "include"
        });
        if (!response.ok) {
          return;
        }
        const data = (await response.json()) as { chats: { id: string; partnerAlias: string }[] };
        const current = data.chats.find((entry) => entry.id === chatId);
        if (current) {
          setPartnerAlias(current.partnerAlias);
        }
      } catch {
        setPartnerAlias(null);
      }
    }
    loadChatMeta();
  }, [chatId]);

  useEffect(() => {
    const socket = getSocketClient();
    socket.emit("join_room", chatId);

    socket.on("receive_message", (payload) => {
      if (payload.chatId !== chatId) return;
      setMessages((previous) => [
        ...previous,
        {
          id: payload.id,
          senderId: payload.senderId,
          text: payload.text,
          createdAt: payload.createdAt
        }
      ]);
    });

    socket.on("typing", (payload) => {
      if (payload.chatId !== chatId) return;
      setTyping(true);
      const timeout = setTimeout(() => setTyping(false), 1200);
      return () => clearTimeout(timeout);
    });

    return () => {
      socket.off("receive_message");
      socket.off("typing");
    };
  }, [chatId]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed) return;
    const socket = getSocketClient();
    socket.emit("send_message", {
      chatId,
      senderId: meId ?? "me",
      text: trimmed
    });
    setInput("");
  }

  function handleTyping() {
    const socket = getSocketClient();
    socket.emit("typing", { chatId, senderId: meId ?? "me" });
  }

  return (
    <main className="flex min-h-screen flex-col bg-background px-4 py-4 md:px-10">
      <header className="glass-panel mb-4 flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar alias={partnerAlias ?? "Anonymous match"} size="sm" />
          <div>
            <p className="text-xs text-zinc-400">Chatting with</p>
            <p className="text-sm font-semibold text-zinc-100">
              {partnerAlias ?? "Anonymous match"}
            </p>
          </div>
        </div>
        <span className="rounded-full bg-lime-300/10 px-3 py-1 text-[0.7rem] text-lime-200">
          Anonymous
        </span>
      </header>

      <section className="glass-panel flex flex-1 flex-col bg-gradient-to-b from-zinc-950/90 via-zinc-950 to-black px-4 py-4">
        <div className="flex-1 space-y-3 overflow-y-auto text-sm">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                meId && message.senderId === meId ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs rounded-2xl px-3 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.85)] ${
                  meId && message.senderId === meId
                    ? "bg-gradient-to-r from-lime-300 to-lime-400 text-black"
                    : "bg-zinc-900/80 text-zinc-100 ring-1 ring-white/5"
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex items-center gap-1 text-[0.7rem] text-zinc-400">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-300" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-300 delay-150" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-300 delay-300" />
              <span>Typing…</span>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <div className="mt-3 flex items-center gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleTyping}
            placeholder="Send a veiled vibe..."
            className="flex-1 rounded-2xl border border-white/10 bg-black/60 px-3 py-2 text-sm outline-none ring-1 ring-transparent transition placeholder:text-zinc-500 focus:border-lime-300/70 focus:ring-lime-300/60"
          />
          <button
            type="button"
            onClick={handleSend}
            className="rounded-2xl bg-gradient-to-r from-lime-300 to-lime-400 px-4 py-2 text-xs font-semibold text-black shadow-[0_18px_40px_rgba(190,242,100,0.6)]"
          >
            Send
          </button>
        </div>
      </section>
    </main>
  );
}
