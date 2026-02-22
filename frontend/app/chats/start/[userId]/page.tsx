"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function StartChatPage() {
  const params = useParams<{ userId: string }>();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function startChat() {
      try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/chats/start", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ targetUserId: params.userId })
        });

        if (!response.ok) {
          if (response.status === 401) {
            setError("You need to sign up or log in before starting a chat.");
            setTimeout(() => {
              router.replace("/auth/enter");
            }, 1500);
          } else {
            const data = await response.json().catch(() => null);
            setError(data?.message ?? "Unable to start chat.");
          }
          return;
        }

        const data = (await response.json()) as { chatId: string };
        router.replace(`/chats/${data.chatId}`);
      } catch {
        setError("Network error while starting chat.");
      }
    }

    startChat();
  }, [params.userId, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-6">
      <div className="glass-panel w-full max-w-sm p-6 text-center text-sm text-zinc-300">
        {!error ? "Starting your anonymous chat..." : error}
      </div>
    </main>
  );
}
