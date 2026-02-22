"use client";

import { useEffect, useState } from "react";

type MeResponse = {
  user: {
    id: string;
    email: string;
    alias: string;
    isPremium: boolean;
  };
};

export default function ProfilePage() {
  const [me, setMe] = useState<MeResponse["user"] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/auth/me", {
          credentials: "include"
        });
        if (!response.ok) {
          setError("Unable to load profile.");
          return;
        }
        const data = (await response.json()) as MeResponse;
        setMe(data.user);
      } catch {
        setError("Network error while loading profile.");
      }
    }
    loadProfile();
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-6">
      <div className="glass-panel w-full max-w-md p-6">
        <h1 className="text-lg font-semibold text-zinc-50">Your profile</h1>
        <p className="mt-1 text-xs text-zinc-400">
          This info stays hidden until you both choose to reveal.
        </p>

        {error && <p className="mt-4 text-xs text-red-400">{error}</p>}

        {me && (
          <div className="mt-4 space-y-3 text-sm text-zinc-200">
            <div>
              <p className="text-xs text-zinc-400">Alias</p>
              <p className="mt-1 text-sm">{me.alias}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Email</p>
              <p className="mt-1 text-sm text-zinc-300">{me.email}</p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Plan</p>
              <p className="mt-1 text-sm">{me.isPremium ? "Premium" : "Standard"}</p>
            </div>
          </div>
        )}

        {!me && !error && (
          <p className="mt-4 text-xs text-zinc-400">Loading your profile...</p>
        )}
      </div>
    </main>
  );
}

