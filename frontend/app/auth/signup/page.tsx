"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alias, setAlias] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(process.env.NEXT_PUBLIC_API_URL + "/auth/signup", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password, alias })
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message ?? "Unable to sign up. Try again.");
        setLoading(false);
        return;
      }

      router.push("/dashboard");
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="glass-panel w-full max-w-md p-8">
        <h1 className="text-center text-2xl font-semibold">Create your vibe</h1>
        <p className="mt-2 text-center text-sm text-zinc-300">
          We keep things anonymous. Your email is never shown to matches.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-xs text-zinc-300">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1 w-full rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none ring-1 ring-transparent transition focus:border-accent-soft/70 focus:ring-accent/60"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-300">Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-1 w-full rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none ring-1 ring-transparent transition focus:border-accent-soft/70 focus:ring-accent/60"
            />
          </div>
          <div>
            <label className="text-xs text-zinc-300">
              Alias <span className="text-zinc-500">(optional)</span>
            </label>
            <input
              type="text"
              value={alias}
              onChange={(event) => setAlias(event.target.value)}
              placeholder="We will generate one if you leave this empty"
              className="mt-1 w-full rounded-2xl border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none ring-1 ring-transparent transition placeholder:text-zinc-500 focus:border-accent-soft/70 focus:ring-accent/60"
            />
          </div>

          {error && <p className="text-xs text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-accent to-accent-soft px-4 py-2.5 text-sm font-medium text-white shadow-glow transition hover:shadow-[0_0_45px_rgba(124,58,237,0.75)] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Creating profile..." : "Sign up"}
          </button>
        </form>
      </div>
    </main>
  );
}
