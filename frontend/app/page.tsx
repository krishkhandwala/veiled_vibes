 "use client";

import Link from "next/link";
import { motion } from "framer-motion";

const cardVariants = {
  initial: { opacity: 0, y: 40, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 }
};

const floatingVariants = {
  animate: {
    y: [-10, 10, -10],
    transition: { duration: 10, repeat: Infinity, ease: "easeInOut" }
  }
};

export default function LandingPage() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden px-6 py-10 md:px-16 lg:px-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(190,242,100,0.26),transparent_55%),radial-gradient(circle_at_bottom,_rgba(24,24,27,0.9),transparent_60%)]" />

      <section className="relative z-10 grid flex-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-8">
          <motion.h1
            className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="bg-gradient-to-r from-lime-300 to-lime-400 bg-clip-text text-transparent">
              Veiled Vibes
            </span>
            <br />
            Swipe-free, anonymous chat with a neon-lounge vibe.
          </motion.h1>

          <motion.p
            className="max-w-xl text-balance text-sm text-zinc-300 sm:text-base"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            Meet new people through conversations, not profiles. Stay veiled while you trade messages,
            then choose to reveal when the connection feels real.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
          >
            <Link
              href="/auth/enter"
              className="group inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-lime-300 to-lime-400 px-6 py-3 text-sm font-semibold text-black shadow-[0_18px_45px_rgba(190,242,100,0.55)] transition-all hover:shadow-[0_0_60px_rgba(190,242,100,0.7)]"
            >
              <span>Enter the Veil</span>
              <span className="transition-transform group-hover:translate-x-0.5">↗</span>
            </Link>
            <span className="text-xs text-zinc-400 sm:text-sm">
              Dark-only interface, neon accents, and profiles that stay private by default.
            </span>
          </motion.div>

          <motion.div
            className="mt-4 flex flex-wrap gap-4 text-xs text-zinc-400 sm:text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-zinc-900/80 px-3 py-1 ring-1 ring-lime-300/30">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-300" />
              Anonymous until you both reveal
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-zinc-900/80 px-3 py-1 ring-1 ring-white/5">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-400" />
              Reveal unlocks after 100 messages
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-zinc-900/80 px-3 py-1 ring-1 ring-white/5">
              <span className="h-1.5 w-1.5 rounded-full bg-zinc-500" />
              Premium can peek a little earlier
            </span>
          </motion.div>
        </div>

        <motion.div
          className="relative grid h-[380px] max-w-lg place-items-center justify-self-center sm:h-[420px] lg:h-[460px]"
          variants={cardVariants}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 -translate-y-6 scale-110 bg-[radial-gradient(circle_at_top,_rgba(190,242,100,0.28),transparent_60%),radial-gradient(circle_at_bottom,_rgba(15,23,42,0.95),transparent_60%)] opacity-90 blur-3xl" />

          <motion.div
            className="glass-panel relative z-10 flex h-64 w-52 flex-col justify-between p-4 floating"
            variants={floatingVariants}
            animate="animate"
          >
            <div className="flex items-center justify-between text-xs text-zinc-300">
              <span className="rounded-full bg-zinc-900/80 px-2 py-1 text-[0.65rem] uppercase tracking-wide">
                Sample match
              </span>
              <span className="rounded-full bg-lime-300/10 px-2 py-1 text-[0.65rem] text-lime-200">
                Online
              </span>
            </div>
            <div className="space-y-2">
              <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-zinc-800 to-black shadow-inner" />
              <div>
                <p className="text-sm font-semibold">MidnightMuse</p>
                <p className="text-xs text-zinc-300">Late-night playlists and deeper talks</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[0.7rem] text-zinc-300">
                <span>Message streak</span>
                <span>64 / 100</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-900">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-lime-300 to-lime-400 shadow-[0_0_24px_rgba(190,242,100,0.7)]" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="glass-panel absolute -left-12 top-10 z-0 h-40 w-32 px-3 py-4"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 0.4 }}
          >
            <p className="text-[0.7rem] text-zinc-300">Typing indicator</p>
            <div className="mt-3 flex gap-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-300" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-300 delay-150" />
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-zinc-300 delay-300" />
            </div>
            <p className="mt-4 text-[0.68rem] text-zinc-400">
              You are both anonymous until you both choose to reveal.
            </p>
          </motion.div>

          <motion.div
            className="glass-panel absolute -right-10 bottom-4 z-0 h-40 w-32 px-3 py-4"
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 0.8 }}
          >
            <p className="text-[0.7rem] text-zinc-300">Reveal unlock</p>
            <p className="mt-2 text-[0.68rem] text-zinc-400">
              At 100 messages, a reveal choice appears, only unlocking when you both say yes.
            </p>
          </motion.div>
        </motion.div>
      </section>
    </main>
  );
}
