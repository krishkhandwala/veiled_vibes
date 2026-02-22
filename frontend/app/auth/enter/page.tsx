"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function EnterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="glass-panel relative z-10 w-full max-w-md p-8">
        <motion.h1
          className="text-center text-2xl font-semibold"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Enter the Veil
        </motion.h1>
        <motion.p
          className="mt-2 text-center text-sm text-zinc-300"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Create an account or continue to your anonymous dashboard.
        </motion.p>

        <motion.div
          className="mt-8 space-y-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Link
            href="/auth/signup"
            className="flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-accent to-accent-soft px-4 py-3 text-sm font-medium text-white shadow-glow transition hover:shadow-[0_0_45px_rgba(124,58,237,0.75)]"
          >
            Sign up with email
          </Link>
          <Link
            href="/auth/login"
            className="flex w-full items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/90 transition hover:bg-white/10"
          >
            Log in
          </Link>
        </motion.div>

        <p className="mt-6 text-center text-[0.7rem] text-zinc-400">
          Your alias is auto-generated. Your identity stays hidden until a mutual reveal.
        </p>
      </div>
    </main>
  );
}
