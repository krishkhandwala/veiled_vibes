 "use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Avatar } from "../../components/avatar";

type MatchSuggestion = {
  id: string;
  alias: string;
  vibeLine: string;
  interests: string[];
};

export default function DashboardPage() {
  const [matches, setMatches] = useState<MatchSuggestion[]>([]);

  useEffect(() => {
    async function loadMatches() {
      try {
        const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/matches", {
          credentials: "include"
        });
        if (!response.ok) {
          return;
        }
        const data = (await response.json()) as { matches: MatchSuggestion[] };
        setMatches(data.matches);
      } catch {
        setMatches([]);
      }
    }
    loadMatches();
  }, []);

  return (
    <main className="grid min-h-screen grid-cols-[260px_1fr] bg-background/95 px-4 py-6 md:px-10">
      <aside className="mr-6 flex flex-col gap-4">
        <div className="glass-panel flex flex-col gap-2 p-4">
          <p className="text-[0.7rem] uppercase tracking-[0.18em] text-lime-300/70">
            Veiled vibes
          </p>
          <h2 className="text-sm font-semibold text-zinc-50">Swipe-less, pressure-free chat.</h2>
          <p className="text-[0.7rem] text-zinc-400">
            Matches are anonymous. Avatars and aliases keep things light.
          </p>
        </div>
        <nav className="glass-panel flex flex-col text-sm text-zinc-300">
          <Link
            href="/dashboard"
            className="border-b border-white/5 px-4 py-3 text-lime-300"
          >
            Matches
          </Link>
          <Link href="/chats" className="border-b border-white/5 px-4 py-3 hover:bg-white/5">
            Chats
          </Link>
          <Link href="/profile" className="px-4 py-3 hover:bg-white/5">
            Profile
          </Link>
        </nav>
      </aside>

      <section className="glass-panel flex flex-col p-6">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-50">Match suggestions</h1>
            <p className="text-xs text-zinc-400">
              Curated profiles ready for slow, anonymous conversations.
            </p>
          </div>
        </header>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {matches.map((match) => (
            <article
              key={match.id}
              className="group flex flex-col justify-between rounded-3xl border border-white/5 bg-gradient-to-b from-zinc-900/80 via-zinc-950/90 to-black/90 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.9)] ring-1 ring-lime-300/0 transition hover:-translate-y-1 hover:ring-lime-300/30 hover:shadow-[0_0_60px_rgba(190,242,100,0.35)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar alias={match.alias} size="md" />
                  <div>
                    <p className="text-sm font-semibold text-zinc-50">{match.alias}</p>
                    <p className="mt-1 text-[0.7rem] text-zinc-300">{match.vibeLine}</p>
                  </div>
                </div>
                <span className="rounded-full bg-lime-300/10 px-2 py-1 text-[0.65rem] font-medium text-lime-200">
                  Anonymous
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {match.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full bg-zinc-900/70 px-2 py-1 text-[0.65rem] text-zinc-300 ring-1 ring-white/5"
                  >
                    {interest}
                  </span>
                ))}
              </div>
              <Link
                href={`/chats/start/${match.id}`}
                className="mt-4 inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-lime-300 to-lime-400 px-3 py-2 text-xs font-semibold text-black shadow-[0_18px_40px_rgba(190,242,100,0.5)] transition group-hover:shadow-[0_0_55px_rgba(190,242,100,0.7)]"
              >
                Start anonymous chat
              </Link>
            </article>
          ))}

          {matches.length === 0 && (
            <div className="col-span-full flex h-40 items-center justify-center text-xs text-zinc-400">
              No suggestions yet. We will surface compatible anonymous matches soon.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
